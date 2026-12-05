import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { BuildingData, BuildingType, ObstacleData } from '../types/game';
import {
  createBuildingModel,
  createTree,
  createRock,
  GameMaterials
} from '../utils/Models';
import { sounds } from '../audio/soundEffects';

export interface VillageSceneCallbacks {
  onSelectBuilding: (building: BuildingData | null) => void;
  onSelectObstacle?: (obstacle: ObstacleData | null) => void;
  onCollectResource: (buildingId: string) => void;
  onConfirmPlace: (gridX: number, gridZ: number) => void;
  onConfirmMove?: (buildingId: string, newGridX: number, newGridZ: number) => void;
}

const GRID_CENTER = 18;
const GRID_STEP = 1.6;

interface AmbientParticle {
  mesh: THREE.Mesh;
  basePos: THREE.Vector3;
  speed: number;
  offset: number;
}

interface FloatingPickup {
  mesh: THREE.Mesh;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
}

export class VillageScene {
  private container: HTMLDivElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.OrthographicCamera;
  private animFrameId: number = 0;
  private isDestroyed: boolean = false;
  private isSoftwareGl: boolean = false;
  private resizeObserver: ResizeObserver | null = null;

  // Day / Night Cycle Lighting elements
  private ambientLight!: THREE.AmbientLight;
  private hemiLight!: THREE.HemisphereLight;
  private keyLight!: THREE.DirectionalLight;
  private rimLight!: THREE.DirectionalLight;

  // Grid & Building meshes
  private buildingMeshMap = new Map<string, THREE.Group>();
  private buildingDataList: BuildingData[] = [];
  private selectedBuildingId: string | null = null;
  private hoverGridHelper: THREE.Mesh | null = null;

  // Obstacle meshes
  private obstacleMeshMap = new Map<string, THREE.Group>();
  private obstacleDataList: ObstacleData[] = [];

  // Trees list for wind animation
  private trees: THREE.Group[] = [];

  // Placing & Moving modes
  private isPlacing: boolean = false;
  private placingType: BuildingType | null = null;
  private placingGhost: THREE.Group | null = null;

  private isMovingBuilding: boolean = false;
  private movingBuildingId: string | null = null;
  private movingOriginalGridX: number = 18;
  private movingOriginalGridZ: number = 18;

  private currentGridX: number = GRID_CENTER;
  private currentGridZ: number = GRID_CENTER;

  // Interaction
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2();
  private groundPlane: THREE.Plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  private callbacks: VillageSceneCallbacks;

  // Camera Orbit, Pan & Zoom
  private isPanning: boolean = false;
  private isOrbiting: boolean = false;
  private panStart = new THREE.Vector2();
  private cameraTarget = new THREE.Vector3(0, 0, 0);
  private cameraAngle: number = Math.PI / 4;
  private cameraRadius: number = 34;
  private cameraHeight: number = 28;
  private touchStartDist: number = 0;

  // Villagers & Builders
  private villagers: Array<{ mesh: THREE.Group; target: THREE.Vector3; speed: number }> = [];
  private builderMinions: Array<{ mesh: THREE.Group; hammer: THREE.Mesh }> = [];

  // Ambient atmospheric fireflies/sparks
  private ambientMotes: AmbientParticle[] = [];
  private floatingPickups: FloatingPickup[] = [];

  // Window event listener references for clean disposal
  private onWindowResize = () => this.handleResize();
  private onWindowPointerMove!: (e: MouseEvent) => void;
  private onWindowPointerUp!: () => void;
  private onWindowTouchEnd!: () => void;

  constructor(container: HTMLDivElement, callbacks: VillageSceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;

    // Detect software WebGL
    this.isSoftwareGl = (() => {
      const gl = document.createElement('canvas').getContext('webgl2');
      if (!gl) return true;
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
      const gpu = String(gl.getParameter(param));
      gl.getExtension('WEBGL_lose_context')?.loseContext();
      return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    })();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    // Setup Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.15;
    this.renderer.setPixelRatio(this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(width, height);
    container.appendChild(this.renderer.domElement);

    // Scene & Crisp Atmosphere
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b0e14);
    this.scene.fog = new THREE.Fog(0x0b0e14, 45, 120);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Isometric Orthographic Camera
    const aspect = width / height;
    const frustumSize = 24;
    this.camera = new THREE.OrthographicCamera(
      (-frustumSize * aspect) / 2,
      (frustumSize * aspect) / 2,
      frustumSize / 2,
      -frustumSize / 2,
      0.1,
      150
    );
    this.updateCameraOrbit();

    // Lighting Setup: Day/Night controllable lights
    this.ambientLight = new THREE.AmbientLight(0x475569, 0.95);
    this.scene.add(this.ambientLight);

    this.hemiLight = new THREE.HemisphereLight(0x93c5fd, 0x1f2937, 0.7);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight(0xffedd5, 1.85);
    this.keyLight.position.set(24, 32, 18);
    this.keyLight.castShadow = !this.isSoftwareGl;
    this.keyLight.shadow.mapSize.width = 1024;
    this.keyLight.shadow.mapSize.height = 1024;
    this.keyLight.shadow.camera.left = -34;
    this.keyLight.shadow.camera.right = 34;
    this.keyLight.shadow.camera.top = 34;
    this.keyLight.shadow.camera.bottom = -34;
    this.keyLight.shadow.camera.near = 0.5;
    this.keyLight.shadow.camera.far = 110;
    this.keyLight.shadow.bias = -0.0003;
    this.scene.add(this.keyLight);

    // Secondary cool rim fill light
    this.rimLight = new THREE.DirectionalLight(0x38bdf8, 0.5);
    this.rimLight.position.set(-20, 16, -20);
    this.scene.add(this.rimLight);

    // Build rich terrain
    this.setupTerrain();

    // Grid placement/movement cursor
    const gridGeo = new THREE.PlaneGeometry(2.8, 2.8);
    gridGeo.rotateX(-Math.PI / 2);
    const gridMat = new THREE.MeshBasicMaterial({
      color: 0x22c55e,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    this.hoverGridHelper = new THREE.Mesh(gridGeo, gridMat);
    this.hoverGridHelper.position.y = 0.04;
    this.hoverGridHelper.visible = false;
    this.scene.add(this.hoverGridHelper);

    // Bind interaction events and ResizeObserver
    this.bindEvents();

    // Spawn ambient villagers and motes
    this.spawnVillagers();
    this.spawnAmbientMotes();

    // Start 60 FPS animation loop
    this.tick();
  }

  private setupTerrain() {
    const terrainGeo = new THREE.PlaneGeometry(44, 44, 32, 32);
    terrainGeo.rotateX(-Math.PI / 2);

    const pos = terrainGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vz = pos.getZ(i);
      const dist = Math.sqrt(vx * vx + vz * vz);
      const height = Math.sin(vx * 0.22) * Math.cos(vz * 0.22) * 0.22 - (dist > 18 ? (dist - 18) * 0.18 : 0);
      pos.setY(i, height);
    }
    terrainGeo.computeVertexNormals();

    const terrainMat = new THREE.MeshStandardMaterial({
      color: 0x4a7023,
      roughness: 0.88,
      metalness: 0.05
    });
    const terrain = new THREE.Mesh(terrainGeo, terrainMat);
    terrain.position.y = 0;
    terrain.receiveShadow = true;
    this.scene.add(terrain);

    // Dirt roadways and paths (#8B5A2B)
    const pathMat = new THREE.MeshStandardMaterial({
      color: 0x8b5a2b,
      roughness: 0.95,
      metalness: 0.0
    });

    for (let i = -14; i <= 14; i += 2) {
      const tileZ = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.8), pathMat);
      tileZ.rotateX(-Math.PI / 2);
      tileZ.position.set(0, 0.02, i);
      tileZ.receiveShadow = true;
      this.scene.add(tileZ);

      const tileX = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.6), pathMat);
      tileX.rotateX(-Math.PI / 2);
      tileX.position.set(i, 0.02, 0);
      tileX.receiveShadow = true;
      this.scene.add(tileX);
    }

    // Outer cliffs
    const outerGeo = new THREE.BoxGeometry(75, 2.0, 75);
    const outerMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.95
    });
    const outer = new THREE.Mesh(outerGeo, outerMat);
    outer.position.y = -1.1;
    outer.receiveShadow = true;
    this.scene.add(outer);

    // Perimeter Trees & Rocks
    const decorPositions = [
      [-16, -16], [-13, -17], [-17, -12], [16, -16], [13, -17], [17, -13],
      [-16, 16], [-14, 17], [16, 16], [17, 14], [-17, 0], [17, 0],
      [-13, 13], [13, -13], [-11, -15], [11, 15]
    ];
    decorPositions.forEach(([x, z], idx) => {
      if (idx % 3 === 0) {
        const rock = createRock();
        rock.position.set(x + (Math.random() - 0.5) * 1.5, 0, z + (Math.random() - 0.5) * 1.5);
        this.scene.add(rock);
      } else {
        const tree = createTree();
        tree.position.set(x + (Math.random() - 0.5) * 1.5, 0, z + (Math.random() - 0.5) * 1.5);
        this.scene.add(tree);
        this.trees.push(tree);
      }
    });
  }

  private spawnVillagers() {
    for (let i = 0; i < 4; i++) {
      const vGroup = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.35, 0.2), GameMaterials.woodPlanks());
      body.position.y = 0.2;
      body.castShadow = true;
      vGroup.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.12), GameMaterials.woodLight());
      head.position.y = 0.45;
      vGroup.add(head);

      vGroup.position.set((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10);
      this.scene.add(vGroup);

      this.villagers.push({
        mesh: vGroup,
        target: new THREE.Vector3((Math.random() - 0.5) * 10, 0, (Math.random() - 0.5) * 10),
        speed: 0.8 + Math.random() * 0.4
      });
    }
  }

  private spawnAmbientMotes() {
    // 25 floating motes of light/pollen
    for (let i = 0; i < 25; i++) {
      const mote = new THREE.Mesh(
        new THREE.SphereGeometry(0.06, 6, 6),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: 0.7
        })
      );
      const x = (Math.random() - 0.5) * 26;
      const y = 0.5 + Math.random() * 2.5;
      const z = (Math.random() - 0.5) * 26;
      mote.position.set(x, y, z);
      this.scene.add(mote);

      this.ambientMotes.push({
        mesh: mote,
        basePos: new THREE.Vector3(x, y, z),
        speed: 0.5 + Math.random() * 0.8,
        offset: Math.random() * Math.PI * 2
      });
    }
  }

  public updateBuildings(buildings: BuildingData[]) {
    this.setBuildings(buildings);
  }

  public setBuildings(buildings: BuildingData[]) {
    this.buildingDataList = buildings;

    // Remove old builder minions
    this.builderMinions.forEach((b) => {
      this.scene.remove(b.mesh);
    });
    this.builderMinions = [];

    // Remove existing building meshes
    this.buildingMeshMap.forEach((mesh) => {
      this.scene.remove(mesh);
    });
    this.buildingMeshMap.clear();

    // Reconstruct detailed buildings centered on village square (grid 18, 18 => 0, 0)
    buildings.forEach((b) => {
      const model = createBuildingModel(b.type, b.level);
      const wx = (b.gridX - GRID_CENTER) * GRID_STEP;
      const wz = (b.gridZ - GRID_CENTER) * GRID_STEP;
      model.position.set(wx, 0, wz);
      model.userData = { buildingId: b.id };
      this.scene.add(model);
      this.buildingMeshMap.set(b.id, model);

      // Add resource bubble if uncollected
      if (b.uncollected && b.uncollected > 50) {
        this.addCollectBubble(model, b.productionType || 'gold');
      }

      // If building is currently upgrading, show construction ring and animated builder
      if (b.isUpgrading) {
        this.addConstructionAura(model);
        this.spawnBuilderMinion(wx + 1.2, wz + 0.8);
      }
    });

    if (this.selectedBuildingId) {
      this.selectBuilding(this.selectedBuildingId);
    }
  }

  public updateObstacles(obstacles: ObstacleData[]) {
    this.obstacleMeshMap.forEach((mesh) => {
      this.scene.remove(mesh);
    });
    this.obstacleMeshMap.clear();
    this.obstacleDataList = obstacles;

    obstacles.forEach((obs) => {
      const mesh = obs.type === 'tree' ? createTree() : createRock();
      const wx = (obs.gridX - GRID_CENTER) * GRID_STEP;
      const wz = (obs.gridZ - GRID_CENTER) * GRID_STEP;
      mesh.position.set(wx, 0, wz);
      mesh.userData = { obstacleId: obs.id };
      this.scene.add(mesh);
      this.obstacleMeshMap.set(obs.id, mesh);
    });
  }

  private addCollectBubble(parent: THREE.Group, type: string) {
    const bubbleGeo = new THREE.SphereGeometry(0.32, 12, 12);
    const bubbleMat = new THREE.MeshStandardMaterial({
      color: type === 'gold' ? 0xfbbf24 : type === 'iron' ? 0x94a3b8 : 0xc026d3,
      emissive: type === 'gold' ? 0xd97706 : 0x701a75,
      emissiveIntensity: 0.8
    });
    const bubble = new THREE.Mesh(bubbleGeo, bubbleMat);
    bubble.name = 'collect_bubble';
    bubble.position.set(0, 3.0, 0);
    parent.add(bubble);
  }

  private addConstructionAura(parent: THREE.Group) {
    const ringGeo = new THREE.RingGeometry(1.6, 1.8, 16);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, side: THREE.DoubleSide });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.name = 'upgrade_ring';
    ring.position.y = 0.08;
    parent.add(ring);
  }

  private spawnBuilderMinion(x: number, z: number) {
    const minion = new THREE.Group();
    minion.position.set(x, 0, z);

    // Body
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.45, 0.25), GameMaterials.bannerBlue());
    body.position.y = 0.25;
    minion.add(body);

    // Head with construction helmet
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.14), GameMaterials.woodLight());
    head.position.y = 0.55;
    minion.add(head);

    const helmet = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.1, 8), GameMaterials.goldShine());
    helmet.position.y = 0.65;
    minion.add(helmet);

    // Swinging Gold Hammer
    const hammer = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.35, 0.15), GameMaterials.goldShine());
    hammer.position.set(0.3, 0.4, 0.15);
    minion.add(hammer);

    this.scene.add(minion);
    this.builderMinions.push({ mesh: minion, hammer });
  }

  public spawnFloatingResourceText(pos: THREE.Vector3, type: string) {
    const col = type === 'gold' ? 0xfbbf24 : type === 'iron' ? 0x94a3b8 : 0xc026d3;
    for (let i = 0; i < 4; i++) {
      const spark = new THREE.Mesh(
        new THREE.SphereGeometry(0.12, 6, 6),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.9 })
      );
      spark.position.copy(pos);
      spark.position.y += 1.0;
      this.scene.add(spark);

      this.floatingPickups.push({
        mesh: spark,
        velocity: new THREE.Vector3((Math.random() - 0.5) * 1.5, 2.5 + Math.random(), (Math.random() - 0.5) * 1.5),
        life: 0,
        maxLife: 0.8
      });
    }
  }

  // ==========================================
  // 🏗️ BUILDING PLACEMENT & LIVE MOVEMENT
  // ==========================================

  public startPlacingBuilding(type: BuildingType) {
    this.isPlacing = true;
    this.placingType = type;

    if (this.placingGhost) {
      this.scene.remove(this.placingGhost);
    }

    this.placingGhost = createBuildingModel(type, 1);
    this.placingGhost.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const m = child as THREE.Mesh;
        m.castShadow = false;
        if (Array.isArray(m.material)) {
          m.material = m.material.map((mat) => {
            const clone = mat.clone();
            clone.transparent = true;
            clone.opacity = 0.6;
            return clone;
          });
        } else if (m.material) {
          m.material = m.material.clone();
          m.material.transparent = true;
          m.material.opacity = 0.6;
        }
      }
    });

    const wx = (this.currentGridX - GRID_CENTER) * GRID_STEP;
    const wz = (this.currentGridZ - GRID_CENTER) * GRID_STEP;
    this.placingGhost.position.set(wx, 0, wz);
    this.scene.add(this.placingGhost);

    if (this.hoverGridHelper) {
      this.hoverGridHelper.position.set(wx, 0.04, wz);
      this.hoverGridHelper.visible = true;
    }
  }

  public cancelPlacing() {
    this.isPlacing = false;
    this.placingType = null;
    if (this.placingGhost) {
      this.scene.remove(this.placingGhost);
      this.placingGhost = null;
    }
    if (this.hoverGridHelper) {
      this.hoverGridHelper.visible = false;
    }
  }

  public startMovingBuilding(buildingId: string) {
    const building = this.buildingDataList.find((b) => b.id === buildingId);
    if (!building) return;

    this.isMovingBuilding = true;
    this.movingBuildingId = buildingId;
    this.movingOriginalGridX = building.gridX;
    this.movingOriginalGridZ = building.gridZ;

    if (this.hoverGridHelper) {
      const mat = this.hoverGridHelper.material as THREE.MeshBasicMaterial;
      mat.color.setHex(0xf59e0b);
      this.hoverGridHelper.visible = true;
    }
  }

  public cancelMoving() {
    if (this.isMovingBuilding && this.movingBuildingId) {
      const model = this.buildingMeshMap.get(this.movingBuildingId);
      if (model) {
        const origX = (this.movingOriginalGridX - GRID_CENTER) * GRID_STEP;
        const origZ = (this.movingOriginalGridZ - GRID_CENTER) * GRID_STEP;
        model.position.set(origX, 0, origZ);
      }
    }
    this.isMovingBuilding = false;
    this.movingBuildingId = null;
    if (this.hoverGridHelper) {
      const mat = this.hoverGridHelper.material as THREE.MeshBasicMaterial;
      mat.color.setHex(0x22c55e);
      this.hoverGridHelper.visible = false;
    }
  }

  public selectBuilding(buildingId: string | null) {
    this.selectedBuildingId = buildingId;
    this.buildingMeshMap.forEach((mesh, id) => {
      const existingRing = mesh.getObjectByName('selection_ring');
      if (existingRing) {
        mesh.remove(existingRing);
      }
      if (id === buildingId) {
        const ringGeo = new THREE.RingGeometry(1.7, 1.9, 24);
        ringGeo.rotateX(-Math.PI / 2);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b, side: THREE.DoubleSide });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.name = 'selection_ring';
        ring.position.y = 0.06;
        mesh.add(ring);
      }
    });
  }

  public rotateCamera(angleDelta: number) {
    this.cameraAngle += angleDelta;
    this.updateCameraOrbit();
  }

  public setCameraAnglePreset(preset: number) {
    this.cameraAngle = (preset * Math.PI) / 2 + Math.PI / 4;
    this.updateCameraOrbit();
  }

  private updateCameraOrbit() {
    this.camera.position.x = this.cameraTarget.x + Math.cos(this.cameraAngle) * this.cameraRadius;
    this.camera.position.z = this.cameraTarget.z + Math.sin(this.cameraAngle) * this.cameraRadius;
    this.camera.position.y = this.cameraHeight;
    this.camera.lookAt(this.cameraTarget);
  }

  private handleResize() {
    if (!this.container || this.isDestroyed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    if (width <= 0 || height <= 0) return;

    const aspect = width / height;
    const frustumSize = 24;

    this.camera.left = (-frustumSize * aspect) / 2;
    this.camera.right = (frustumSize * aspect) / 2;
    this.camera.top = frustumSize / 2;
    this.camera.bottom = -frustumSize / 2;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  }

  private bindEvents() {
    const el = this.renderer.domElement;

    if (typeof ResizeObserver !== 'undefined' && this.container) {
      this.resizeObserver = new ResizeObserver(() => {
        this.handleResize();
      });
      this.resizeObserver.observe(this.container);
    }
    window.addEventListener('resize', this.onWindowResize);

    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const onPointerDown = (e: MouseEvent) => {
      if (e.button === 0) {
        this.isPanning = true;
        this.panStart.set(e.clientX, e.clientY);
      } else if (e.button === 2) {
        this.isOrbiting = true;
        this.panStart.set(e.clientX, e.clientY);
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      // Project ground ray
      this.raycaster.setFromCamera(this.pointer, this.camera);
      const intersectPoint = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.groundPlane, intersectPoint)) {
        this.currentGridX = Math.round(intersectPoint.x / GRID_STEP) + GRID_CENTER;
        this.currentGridZ = Math.round(intersectPoint.z / GRID_STEP) + GRID_CENTER;

        this.currentGridX = Math.max(8, Math.min(28, this.currentGridX));
        this.currentGridZ = Math.max(8, Math.min(28, this.currentGridZ));

        const wx = (this.currentGridX - GRID_CENTER) * GRID_STEP;
        const wz = (this.currentGridZ - GRID_CENTER) * GRID_STEP;

        if (this.hoverGridHelper) {
          this.hoverGridHelper.position.set(wx, 0.04, wz);
        }

        if (this.isPlacing && this.placingGhost) {
          this.placingGhost.position.set(wx, 0, wz);
        }

        if (this.isMovingBuilding && this.movingBuildingId) {
          const model = this.buildingMeshMap.get(this.movingBuildingId);
          if (model) {
            model.position.set(wx, 0, wz);
          }
        }
      }

      if (this.isPanning) {
        const dx = e.clientX - this.panStart.x;
        const dy = e.clientY - this.panStart.y;
        this.panStart.set(e.clientX, e.clientY);

        const panSpeed = 0.035;
        const offset = new THREE.Vector3(-dx * panSpeed + dy * panSpeed, 0, dx * panSpeed + dy * panSpeed);
        this.cameraTarget.add(offset);
        this.updateCameraOrbit();
      }

      if (this.isOrbiting) {
        const dx = e.clientX - this.panStart.x;
        this.panStart.set(e.clientX, e.clientY);
        this.rotateCamera(dx * 0.008);
      }
    };

    const onPointerUp = () => {
      if (this.isOrbiting) {
        this.isOrbiting = false;
        return;
      }
      this.isPanning = false;

      this.raycaster.setFromCamera(this.pointer, this.camera);

      // Handle placing confirm
      if (this.isPlacing) {
        sounds.playPlace();
        this.callbacks.onConfirmPlace(this.currentGridX, this.currentGridZ);
        this.cancelPlacing();
        return;
      }

      // Handle moving confirm
      if (this.isMovingBuilding && this.movingBuildingId) {
        sounds.playPlace();
        if (this.callbacks.onConfirmMove) {
          this.callbacks.onConfirmMove(this.movingBuildingId, this.currentGridX, this.currentGridZ);
        }
        this.isMovingBuilding = false;
        this.movingBuildingId = null;
        if (this.hoverGridHelper) {
          const mat = this.hoverGridHelper.material as THREE.MeshBasicMaterial;
          mat.color.setHex(0x22c55e);
          this.hoverGridHelper.visible = false;
        }
        return;
      }

      // Check building click
      const buildingIntersects = this.raycaster.intersectObjects(Array.from(this.buildingMeshMap.values()), true);
      if (buildingIntersects.length > 0) {
        let topGroup: THREE.Object3D | null = buildingIntersects[0].object;
        while (topGroup && !topGroup.userData.buildingId && topGroup.parent) {
          topGroup = topGroup.parent;
        }

        if (topGroup && topGroup.userData.buildingId) {
          const bId = topGroup.userData.buildingId;
          const found = this.buildingDataList.find((b) => b.id === bId) || null;
          this.selectBuilding(bId);
          this.callbacks.onSelectBuilding(found);

          if (found && found.uncollected && found.uncollected > 50) {
            sounds.playCollect();
            this.spawnFloatingResourceText(topGroup.position, found.productionType || 'gold');
            this.callbacks.onCollectResource(bId);
          } else {
            sounds.playClick();
          }
          return;
        }
      }

      // Check obstacle click
      const obsIntersects = this.raycaster.intersectObjects(Array.from(this.obstacleMeshMap.values()), true);
      if (obsIntersects.length > 0) {
        let topGroup: THREE.Object3D | null = obsIntersects[0].object;
        while (topGroup && !topGroup.userData.obstacleId && topGroup.parent) {
          topGroup = topGroup.parent;
        }
        if (topGroup && topGroup.userData.obstacleId) {
          const obsId = topGroup.userData.obstacleId;
          const foundObs = this.obstacleDataList.find((o) => o.id === obsId) || null;
          if (foundObs && this.callbacks.onSelectObstacle) {
            sounds.playClick();
            this.callbacks.onSelectObstacle(foundObs);
            this.selectBuilding(null);
            return;
          }
        }
      }

      // Clicked on empty terrain
      this.selectBuilding(null);
      this.callbacks.onSelectBuilding(null);
      if (this.callbacks.onSelectObstacle) {
        this.callbacks.onSelectObstacle(null);
      }
    };

    // Touch events for mobile phones
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        this.isPanning = true;
        this.panStart.set(e.touches[0].clientX, e.touches[0].clientY);
      } else if (e.touches.length === 2) {
        this.isPanning = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        this.touchStartDist = Math.hypot(dx, dy);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1 && this.isPanning) {
        const dx = e.touches[0].clientX - this.panStart.x;
        const dy = e.touches[0].clientY - this.panStart.y;
        this.panStart.set(e.touches[0].clientX, e.touches[0].clientY);

        const panSpeed = 0.04;
        const offset = new THREE.Vector3(-dx * panSpeed + dy * panSpeed, 0, dx * panSpeed + dy * panSpeed);
        this.cameraTarget.add(offset);
        this.updateCameraOrbit();
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (this.touchStartDist > 0) {
          const factor = dist / this.touchStartDist;
          this.camera.zoom = Math.max(0.6, Math.min(2.5, this.camera.zoom * factor));
          this.camera.updateProjectionMatrix();
        }
        this.touchStartDist = dist;
      }
    };

    const onTouchEnd = () => {
      this.isPanning = false;
      this.touchStartDist = 0;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const zoomFactor = e.deltaY > 0 ? 1.08 : 0.92;
      this.camera.zoom = Math.max(0.6, Math.min(2.5, this.camera.zoom * (1 / zoomFactor)));
      this.camera.updateProjectionMatrix();
    };

    this.onWindowPointerMove = onPointerMove;
    this.onWindowPointerUp = onPointerUp;
    this.onWindowTouchEnd = onTouchEnd;

    el.addEventListener('contextmenu', onContextMenu);
    el.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', this.onWindowPointerMove);
    window.addEventListener('mouseup', this.onWindowPointerUp);
    el.addEventListener('wheel', onWheel, { passive: false });

    el.addEventListener('touchstart', onTouchStart, { passive: true });
    el.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', this.onWindowTouchEnd);
  }

  private tick = () => {
    if (this.isDestroyed) return;

    const time = performance.now() * 0.001;

    // Day / Night cycle smoothly modulated with Math.sin
    const dayFactor = (Math.sin(time * 0.05) + 1) * 0.5;
    this.keyLight.intensity = 0.5 + dayFactor * 1.35;
    this.ambientLight.intensity = 0.4 + dayFactor * 0.55;

    // 1. Gently sway trees in wind
    this.trees.forEach((tree, idx) => {
      const sway = Math.sin(time * 2 + idx) * 0.035;
      tree.rotation.z = sway;
      tree.rotation.x = sway * 0.5;
    });

    // 2. Animate building elements
    this.buildingMeshMap.forEach((group) => {
      const flag = group.getObjectByName('wavingFlag');
      if (flag) {
        flag.rotation.y = Math.PI / 2 + Math.sin(time * 6) * 0.2;
      }

      const crystal = group.getObjectByName('arcaneCrystal');
      if (crystal) {
        crystal.rotation.y = time * 2;
        crystal.position.y = 3.2 + Math.sin(time * 3) * 0.08;
      }

      const ring = group.getObjectByName('arcaneRing');
      if (ring) {
        ring.rotation.z = time * 1.5;
      }

      const valve = group.getObjectByName('elixirValve');
      if (valve) {
        valve.rotation.z = time * 3;
      }

      const bubble = group.getObjectByName('collect_bubble');
      if (bubble) {
        bubble.position.y = 3.0 + Math.sin(time * 4) * 0.15;
      }

      const flame = group.getObjectByName('templeFlame');
      if (flame) {
        flame.scale.setScalar(1 + Math.sin(time * 8) * 0.1);
      }
    });

    // 3. Move ambient villagers
    this.villagers.forEach((v) => {
      const dir = new THREE.Vector3().subVectors(v.target, v.mesh.position);
      if (dir.length() < 0.25) {
        v.target.set((Math.random() - 0.5) * 12, 0, (Math.random() - 0.5) * 12);
      } else {
        dir.normalize();
        v.mesh.position.addScaledVector(dir, v.speed * 0.025);
        v.mesh.lookAt(v.target.x, 0, v.target.z);
      }
    });

    // 4. Animate builder minions swinging hammers
    this.builderMinions.forEach((b, idx) => {
      b.hammer.rotation.x = Math.sin(time * 7 + idx) * 0.8;
    });

    // 5. Animate ambient fireflies/motes
    this.ambientMotes.forEach((mote) => {
      mote.mesh.position.y = mote.basePos.y + Math.sin(time * mote.speed + mote.offset) * 0.35;
      mote.mesh.position.x = mote.basePos.x + Math.cos(time * 0.4 + mote.offset) * 0.4;
    });

    // 6. Update floating pickups
    for (let i = this.floatingPickups.length - 1; i >= 0; i--) {
      const fp = this.floatingPickups[i];
      fp.life += 0.016;
      fp.mesh.position.addScaledVector(fp.velocity, 0.016);
      const prog = fp.life / fp.maxLife;
      const mat = fp.mesh.material as THREE.MeshBasicMaterial;
      if (mat) mat.opacity = Math.max(0, 0.9 * (1 - prog));
      if (fp.life >= fp.maxLife) {
        this.scene.remove(fp.mesh);
        this.floatingPickups.splice(i, 1);
      }
    }

    this.renderer.render(this.scene, this.camera);
    this.animFrameId = requestAnimationFrame(this.tick);
  };

  public destroy() {
    this.isDestroyed = true;
    if (this.resizeObserver) {
      this.resizeObserver.disconnect();
      this.resizeObserver = null;
    }
    cancelAnimationFrame(this.animFrameId);
    window.removeEventListener('resize', this.onWindowResize);
    if (this.onWindowPointerMove) {
      window.removeEventListener('mousemove', this.onWindowPointerMove);
    }
    if (this.onWindowPointerUp) {
      window.removeEventListener('mouseup', this.onWindowPointerUp);
    }
    if (this.onWindowTouchEnd) {
      window.removeEventListener('touchend', this.onWindowTouchEnd);
    }
    this.renderer.dispose();
    if (this.renderer.domElement.parentElement) {
      this.renderer.domElement.parentElement.removeChild(this.renderer.domElement);
    }
  }
}
