/** Emulate Solar System Class*/
class SolarSystem {
  constructor(opts = {}) {
    this.width = opts.width || window.innerWidth;
    this.height = opts.height || window.innerHeight;
    this.output = opts.output || document.createElement('div');
    this.scene = new THREE.Scene();
    this.loader = new THREE.TextureLoader();
    this.earthPosition = 0;
    this.moonPosition = 0;
  }
  /** initialize renderer and camera */
  init() {
    {
      this.renderer = new THREE.WebGLRenderer({
        antialias: true
      });
      this.renderer.setClearColor(0x000000);
      this.renderer.setPixelRatio(window.devicePixelRatio || 1);
      this.renderer.setSize(this.width, this.height);
      this.output.appendChild(this.renderer.domElement);
    } {
      const perscamera = new THREE.PerspectiveCamera(45, this.width / this.height, 1, 10000000);
      // const orthocamera = new THREE.OrthographicCamera(this.width / -2, this.width / 2, this.height / 2, this.height / -2, 1, 10000);
      this.camera = perscamera;
      this.camera.position.set(30, 15, 30);
    }
  }
  enableControls() {
    this.controls = new THREE.TrackballControls(this.camera);
    this.controls.autoRotate = true;
  }
  enableHelper() {
    const gridHelper = new THREE.GridHelper(100, 50);
    this.scene.add(gridHelper);
    const axisHelper = new THREE.AxisHelper(100, 50);
    this.scene.add(axisHelper);
    const lightHelper = new THREE.HemisphereLightHelper(this.light, 20);
    this.scene.add(lightHelper);
  }
  /** add lights */
  addDirectionalLight() {
    this.light = new THREE.HemisphereLight( 0xffffbb, 0x080820, 0.5 );
    this.light.position.set(10, 10, 0);
    this.scene.add(this.light);
  }
  addAmbientLight() {
    this.ambientLight = new THREE.AmbientLight(0xcccccc);
    this.scene.add(this.ambientLight);
  }
  /** add objects */
  addSun() {
    const sunTexture = this.loader.load('sun.jpg');
    const sunGeometry = new THREE.SphereGeometry(5, 200, 200);
    const sunMaterial = new THREE.MeshPhongMaterial({
      map: sunTexture,
    });
    this.sun = new THREE.Mesh(sunGeometry, sunMaterial);
    this.scene.add(this.sun);
  }
  addEarth() {
    const earthTexture = this.loader.load('earth.png');
    const earthGeometry = new THREE.SphereGeometry(1, 200, 200);
    const earthMaterial = new THREE.MeshPhongMaterial({
      map: earthTexture,
    });
    this.earth = new THREE.Mesh(earthGeometry, earthMaterial);
    this.scene.add(this.earth);
  }
  addMoon() {
    const moonTexture = this.loader.load('moon.jpg');
    const moonGeometry = new THREE.SphereGeometry(0.3, 200, 200);
    const moonMaterial = new THREE.MeshPhongMaterial({
      map: moonTexture,
    });
    this.moon = new THREE.Mesh(moonGeometry, moonMaterial);
    this.scene.add(this.moon);
  }
  addStars() {
    //create the texture
    const starTexture = this.loader.load('star.png');
    const starsGeometry = new THREE.Geometry();
    for (var i = 0; i < 50000; i++) {
      var star = new THREE.Vector3();
      star.x = THREE.Math.randFloatSpread(2000);
      star.y = THREE.Math.randFloatSpread(2000);
      star.z = THREE.Math.randFloatSpread(2000);
      starsGeometry.vertices.push(star);
    }
    const starsMaterial = new THREE.PointsMaterial({
      map: starTexture,
      size: 5,
      transparent: true,
    });
    this.starField = new THREE.Points(starsGeometry, starsMaterial);
    this.scene.add(this.starField);
  }
  /** rendering function */
  render() {
    requestAnimationFrame(() => {
      this.render();
    });
    //increase position value
    this.earthPosition += THREE.Math.degToRad(0.016);
    this.moonPosition += THREE.Math.degToRad(0.222);
    //rotate sun
    this.sun.rotation.y += THREE.Math.degToRad(0.24);
    //rotate and revolve earth
    this.earth.rotation.y += THREE.Math.degToRad(6);
    this.earth.position.x = Math.sin(this.earthPosition) * 20;
    this.earth.position.z = Math.cos(this.earthPosition) * 20;
    //rotate and revolve moon
    this.moon.rotation.y += THREE.Math.degToRad(0.222);
    this.moon.position.x = Math.sin(this.moonPosition) * 3 + this.earth.position.x;
    this.moon.position.z = Math.cos(this.moonPosition) * 3 + this.earth.position.z;
    this.starField.rotation.y += 0.0001;
    if (typeof this.controls === 'undefined') {} else {
      this.controls.update();
    }
    this.renderer.render(this.scene, this.camera);
  }
  /** resize function */
  onResize() {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  }
}
/** execute */
(() => {
  const solarSystem = new SolarSystem({
    output: document.getElementById('stage'),
  });
  solarSystem.init();
  solarSystem.addDirectionalLight();
  solarSystem.addAmbientLight();
  solarSystem.enableControls();
  // solarSystem.enableHelper();
  solarSystem.addSun();
  solarSystem.addEarth();
  solarSystem.addMoon();
  solarSystem.addStars();
  window.addEventListener('resize', () => {
    solarSystem.onResize();
  }, false);
  solarSystem.render();
})();
