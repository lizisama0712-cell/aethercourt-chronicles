// 游戏与资产交换包共用的空间数据。水平坐标依次为 x、z，单位为米。
export const layout = Object.freeze({
  spawn: [0, 2.2],
  yaw: Math.PI,
  resident: [1.25, -1.69],
  posts: [
    [-2.85, -2.42],
    [2.58, -0.12],
  ],
  walkRadius: 4.15,
  postCollision: 0.79,
  postReadRadius: 1.39,
  residentCollision: 0.72,
  walkSpeed: 1.86,
  runSpeed: 3.6,
  cameraRadius: 6.04,
})
