export default class LevelManager {
  constructor(experience) {
    this.experience = experience
    this.currentLevel = 1
    this.totalLevels = 2

    // objetivo de monedas por nivel
    this.pointsToComplete = {
      1: 10,
      2: 10
    }
  }

  nextLevel() {
    if (this.currentLevel < this.totalLevels) {
      this.currentLevel++

      this.experience.world.clearCurrentScene()
      this.experience.world.loadLevel(this.currentLevel)

      // Recolocar al robot tras cargar (ajusta si tu nivel 2 cambia)
      setTimeout(() => {
        this.experience.world.resetRobotPosition({ x: -17, y: 1.5, z: -67 })
      }, 1000)
    }
  }

  resetLevel() {
    this.currentLevel = 1
    this.experience.world.loadLevel(this.currentLevel)
  }

  getCurrentLevelTargetPoints() {
    return this.pointsToComplete?.[this.currentLevel] ?? 10
  }
}
