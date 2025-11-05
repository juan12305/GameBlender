// Floor.js
import * as THREE from 'three'
import * as CANNON from 'cannon-es'

export default class Floor {
  constructor(experience) {
    this.experience = experience
    this.scene = this.experience.scene
    this.resources = this.experience.resources
    this.physics = this.experience.physics

    this.setGeometry()
    this.setTextures()
    this.setMaterial()
    this.setMesh()
    this.setPhysics()
  }

  setGeometry() {
    // Plano visual (sin grosor)
    this.size = { width: 300, depth: 500 }
    this.geometry = new THREE.PlaneGeometry(this.size.width, this.size.depth)
  }

  setTextures() {
    this.textures = {}
    if (this.resources?.items?.grassColorTexture) {
      this.textures.color = this.resources.items.grassColorTexture
      this.textures.color.colorSpace = THREE.SRGBColorSpace
      this.textures.color.repeat.set(50, 50)
      this.textures.color.wrapS = THREE.RepeatWrapping
      this.textures.color.wrapT = THREE.RepeatWrapping
    }
    if (this.resources?.items?.grassNormalTexture) {
      this.textures.normal = this.resources.items.grassNormalTexture
      this.textures.normal.repeat.set(50, 50)
      this.textures.normal.wrapS = THREE.RepeatWrapping
      this.textures.normal.wrapT = THREE.RepeatWrapping
    }
  }

  setMaterial() {
    // Usa textura si existe; si no, color base
    const params = {
      color: 0xC2B280, // arena/verde claro
      side: THREE.DoubleSide
    }
    if (this.textures.color)  params.map = this.textures.color
    if (this.textures.normal) params.normalMap = this.textures.normal
    this.material = new THREE.MeshStandardMaterial(params)
  }

  setMesh() {
    this.mesh = new THREE.Mesh(this.geometry, this.material)
    this.mesh.rotation.x = -Math.PI / 2 // acostar el plano (Y arriba)
    this.mesh.position.set(0, 0, 0)     // superficie en Y=0
    this.mesh.receiveShadow = true

    // 🔖 Muy importante para el controller
    this.mesh.userData.isGround = true
    this.mesh.userData.levelObject = true

    this.scene.add(this.mesh)
  }

  setPhysics() {
    // Plano infinito en Cannon apuntando a +Y (normal)
    const shape = new CANNON.Plane()
    this.body = new CANNON.Body({
      mass: 0,
      shape: shape,
      material: this.physics?.obstacleMaterial || undefined // opcional
    })
    // Alinear como el plano visual (superficie en Y=0)
    this.body.quaternion.setFromEuler(-Math.PI / 2, 0, 0) // X-90°
    this.body.position.set(0, 0, 0)

    this.physics.world.addBody(this.body)
  }
}
