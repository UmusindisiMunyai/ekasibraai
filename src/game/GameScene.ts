
import * as THREE from 'three';

/**
 * GameScene is responsible for setting up and rendering
 * the 3D game world.
 *
 * It manages the scene, camera, renderer and lighting.
 */
export class GameScene {
  // The scene contains all objects that belong to our 3D world.
  private scene: THREE.Scene;

  // The camera determines what the player sees.
  private camera: THREE.PerspectiveCamera;

  // The renderer draws the 3D scene onto the HTML canvas.
  private renderer: THREE.WebGLRenderer;

  // Store the container that holds our game canvas.
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;

    // Create the main 3D scene.
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x87ceeb);

    // Create a perspective camera to give the world depth.
    this.camera = new THREE.PerspectiveCamera(
      60,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    // Position the camera so we can see the ground.
    this.camera.position.set(0, 5, 10);
    this.camera.lookAt(0, 0, 0);

    // Create the WebGL renderer.
    this.renderer = new THREE.WebGLRenderer({
      antialias: true
    });

    // Improve rendering quality on high-resolution screens.
    this.renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    // Give the generated canvas the ID used by our CSS.
    this.renderer.domElement.id = 'game-canvas';

    // Add the canvas to the game container.
    this.container.appendChild(this.renderer.domElement);

    this.addLighting();
    this.addGround();

    // Keep the game correctly sized when the browser resizes.
    window.addEventListener('resize', this.handleResize);

    // Start continuously rendering the 3D world.
    this.animate();
  }

  /**
   * Adds lighting to make objects visible
   * and give the environment a more natural appearance.
   */
  private addLighting(): void {
    // Hemisphere light softly illuminates the sky and ground.
    const hemisphereLight = new THREE.HemisphereLight(
      0xffffff,
      0x6b705c,
      2
    );

    this.scene.add(hemisphereLight);

    // Directional light simulates sunlight.
    const sunlight = new THREE.DirectionalLight(
      0xffffff,
      2
    );

    sunlight.position.set(5, 10, 5);

    this.scene.add(sunlight);
  }

  /**
   * Creates a large ground surface for our neighbourhood.
   */
  private addGround(): void {
    const groundGeometry = new THREE.PlaneGeometry(
      100,
      100
    );

    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x77776d,
      roughness: 0.9
    });

    const ground = new THREE.Mesh(
      groundGeometry,
      groundMaterial
    );

    // Rotate the plane so it lies horizontally.
    ground.rotation.x = -Math.PI / 2;

    this.scene.add(ground);
  }

  /**
   * Updates the camera and renderer when the game window changes size.
   */
  private handleResize = (): void => {
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();

    this.renderer.setSize(width, height);
  };

  /**
   * The animation loop continuously renders the scene.
   */
  private animate = (): void => {
    requestAnimationFrame(this.animate);

    this.renderer.render(this.scene, this.camera);
  };
}
