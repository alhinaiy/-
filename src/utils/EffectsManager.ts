import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export interface FloatingText {
  sprite: THREE.Sprite;
  velocity: THREE.Vector3;
  life: number;
  maxLife: number;
  initialScale: number;
}

export type DamageStyle = 'normal' | 'crit' | 'heal' | 'spell' | 'siege';

/**
 * 🎬 EffectsManager: AAA Game Feel, Post-Processing Bloom, Screen Shake & Floating Damage
 */
export class EffectsManager {
  private scene: THREE.Scene;
  private camera: THREE.Camera;
  private renderer: THREE.WebGLRenderer;
  private isSoftwareGl: boolean;

  // Post Processing
  private composer: EffectComposer | null = null;
  private bloomPass: UnrealBloomPass | null = null;

  // Screen Shake (Trauma-based non-linear system)
  private trauma: number = 0;
  private traumaDecay: number = 1.6; // decays per second
  private shakeTime: number = 0;
  private maxOffset: number = 0.9;
  private maxRoll: number = 0.04;

  // Floating damage number sprites
  private floatingTexts: FloatingText[] = [];
  private textTextureCache = new Map<string, THREE.Texture>();

  // Cinematic Slow-Motion
  private timeScale: number = 1.0;
  private targetTimeScale: number = 1.0;
  private slowMoRecoverySpeed: number = 3.0;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.Camera,
    width: number,
    height: number,
    isSoftwareGl: boolean = false
  ) {
    this.renderer = renderer;
    this.scene = scene;
    this.camera = camera;
    this.isSoftwareGl = isSoftwareGl;

    // Initialize Post-Processing on hardware GPUs only
    if (!this.isSoftwareGl) {
      try {
        const renderPass = new RenderPass(this.scene, this.camera);
        const bloom = new UnrealBloomPass(
          new THREE.Vector2(width, height),
          0.65, // bloom strength
          0.45, // bloom radius
          0.82  // bloom threshold (only bright highlights glow)
        );

        const composer = new EffectComposer(this.renderer);
        composer.addPass(renderPass);
        composer.addPass(bloom);

        this.composer = composer;
        this.bloomPass = bloom;
      } catch (err) {
        console.warn('Post-processing initialization skipped:', err);
        this.composer = null;
      }
    }
  }

  /**
   * Add camera trauma (0.0 to 1.0)
   * e.g., 0.3 for troop hit, 0.6 for mortar impact, 0.9 for building collapse or hero skill
   */
  public addTrauma(amount: number) {
    this.trauma = Math.min(1.0, this.trauma + amount);
  }

  /**
   * Triggers a brief cinematic slow-motion window (e.g. hero ultimate skill)
   */
  public triggerCinematicSlowMo(durationSec: number = 0.5, slowScale: number = 0.25) {
    this.timeScale = slowScale;
    this.targetTimeScale = 1.0;
    this.addTrauma(0.85);
  }

  /**
   * Current active time scale for battle simulation
   */
  public getTimeScale(): number {
    return this.timeScale;
  }

  /**
   * Updates trauma, camera shake offset, floating numbers, and slow-motion recovery
   */
  public update(delta: number): { offsetX: number; offsetY: number; offsetZ: number; roll: number } {
    // 1. Recover slow-motion smoothly
    if (this.timeScale < this.targetTimeScale) {
      this.timeScale = Math.min(this.targetTimeScale, this.timeScale + delta * this.slowMoRecoverySpeed);
    }

    // 2. Decay trauma
    if (this.trauma > 0) {
      this.trauma = Math.max(0, this.trauma - delta * this.traumaDecay);
    }

    // 3. Calculate non-linear screen shake
    let offsetX = 0;
    let offsetY = 0;
    let offsetZ = 0;
    let roll = 0;

    if (this.trauma > 0.001) {
      this.shakeTime += delta * 32.0;
      const shake = this.trauma * this.trauma; // quadratic curve for punchy weight
      offsetX = (Math.sin(this.shakeTime * 1.3) * 0.7 + Math.sin(this.shakeTime * 2.7) * 0.3) * this.maxOffset * shake;
      offsetY = (Math.cos(this.shakeTime * 1.7) * 0.7 + Math.cos(this.shakeTime * 3.1) * 0.3) * this.maxOffset * shake;
      offsetZ = (Math.sin(this.shakeTime * 0.9) * 0.5) * this.maxOffset * shake;
      roll = (Math.sin(this.shakeTime * 2.1)) * this.maxRoll * shake;
    }

    // 4. Update floating damage numbers
    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.life += delta;

      // Move upward and drift slightly
      ft.sprite.position.addScaledVector(ft.velocity, delta);
      ft.velocity.y *= 0.96; // slight vertical drag

      const progress = ft.life / ft.maxLife;

      // Pop in scale then fade out
      if (progress < 0.2) {
        const s = THREE.MathUtils.lerp(ft.initialScale * 0.5, ft.initialScale * 1.25, progress / 0.2);
        ft.sprite.scale.set(s, s * 0.5, 1);
      } else {
        const s = THREE.MathUtils.lerp(ft.initialScale * 1.25, ft.initialScale * 0.9, (progress - 0.2) / 0.8);
        ft.sprite.scale.set(s, s * 0.5, 1);
      }

      // Fade opacity
      const material = ft.sprite.material as THREE.SpriteMaterial;
      if (material) {
        material.opacity = Math.max(0, 1 - Math.pow(progress, 1.8));
      }

      if (ft.life >= ft.maxLife) {
        this.scene.remove(ft.sprite);
        material.dispose();
        this.floatingTexts.splice(i, 1);
      }
    }

    return { offsetX, offsetY, offsetZ, roll };
  }

  /**
   * Spawns a crisp 3D floating damage or healing numeral in world space
   */
  public spawnDamageNumber(
    worldPos: THREE.Vector3,
    value: number | string,
    style: DamageStyle = 'normal'
  ) {
    const textStr = typeof value === 'number' ? (value > 0 ? `-${Math.round(value)}` : '0') : value;
    const cacheKey = `${textStr}_${style}`;

    let texture = this.textTextureCache.get(cacheKey);
    if (!texture) {
      texture = this.createDamageTexture(textStr, style);
      this.textTextureCache.set(cacheKey, texture);
    }

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 1.0,
      depthTest: false,
      depthWrite: false,
    });

    const sprite = new THREE.Sprite(material);
    // Position with a slight random scatter so multiple hits don't overlap completely
    const jitterX = (Math.random() - 0.5) * 0.7;
    const jitterZ = (Math.random() - 0.5) * 0.7;
    sprite.position.set(worldPos.x + jitterX, worldPos.y + 1.6 + Math.random() * 0.3, worldPos.z + jitterZ);

    const baseScale = style === 'crit' || style === 'siege' ? 2.2 : 1.6;
    sprite.scale.set(baseScale, baseScale * 0.5, 1);
    this.scene.add(sprite);

    this.floatingTexts.push({
      sprite,
      velocity: new THREE.Vector3(
        (Math.random() - 0.5) * 0.8,
        style === 'crit' ? 3.4 : 2.5,
        (Math.random() - 0.5) * 0.8
      ),
      life: 0,
      maxLife: style === 'crit' ? 1.1 : 0.85,
      initialScale: baseScale,
    });
  }

  /**
   * Procedural canvas texture generator for damage numbers
   */
  private createDamageTexture(text: string, style: DamageStyle): THREE.CanvasTexture {
    const canvas = document.createElement('canvas');
    canvas.width = 256;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');

    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let fillColor = '#FBBF24'; // amber
      let strokeColor = '#000000';
      let glowColor = 'rgba(245, 158, 11, 0.8)';
      let fontSize = 54;

      if (style === 'crit') {
        fillColor = '#EF4444'; // crimson
        glowColor = 'rgba(239, 68, 68, 0.9)';
        fontSize = 62;
      } else if (style === 'heal') {
        fillColor = '#10B981'; // emerald
        glowColor = 'rgba(16, 185, 129, 0.9)';
        fontSize = 52;
      } else if (style === 'spell') {
        fillColor = '#A855F7'; // purple
        glowColor = 'rgba(168, 85, 247, 0.9)';
        fontSize = 56;
      } else if (style === 'siege') {
        fillColor = '#F97316'; // orange
        glowColor = 'rgba(249, 115, 22, 0.9)';
        fontSize = 60;
      }

      ctx.font = `900 ${fontSize}px "Tajawal", -apple-system, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // Soft outer glow
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = 16;
      ctx.lineWidth = 10;
      ctx.strokeStyle = strokeColor;
      ctx.strokeText(text, 128, 64);

      // Inner fill
      ctx.shadowBlur = 0;
      ctx.fillStyle = fillColor;
      ctx.fillText(text, 128, 64);

      // Subtle top highlight sheen
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 0.45;
      ctx.fillText(text, 128, 62);
      ctx.globalAlpha = 1.0;
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    return texture;
  }

  /**
   * Renders the scene either with Bloom post-processing or default renderer
   */
  public render() {
    if (this.composer && !this.isSoftwareGl) {
      this.composer.render();
    } else {
      this.renderer.render(this.scene, this.camera);
    }
  }

  /**
   * Resize pass buffers
   */
  public setSize(width: number, height: number) {
    if (this.composer) {
      this.composer.setSize(width, height);
    }
    if (this.bloomPass) {
      this.bloomPass.setSize(width, height);
    }
  }

  /**
   * Cleanup
   */
  public dispose() {
    this.floatingTexts.forEach((ft) => {
      this.scene.remove(ft.sprite);
      (ft.sprite.material as THREE.Material).dispose();
    });
    this.floatingTexts = [];

    this.textTextureCache.forEach((tex) => tex.dispose());
    this.textTextureCache.clear();

    if (this.composer) {
      this.composer.dispose();
      this.composer = null;
    }
  }
}
