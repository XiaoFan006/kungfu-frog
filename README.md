# 功夫奶蛙 · 3D 模型

![功夫奶蛙](assets/kungfu-frog-preview.png)

一个卡通奶蛙角色的 3D 模型，摆出功夫起手式。

## 模型信息

| 项目 | 数值 |
|---|---|
| 文件 | `models/kungfu_frog.glb`（需合并，见下） |
| 面数 | 1,999,784 |
| 顶点数 | 1,076,246 |
| 贴图 | 3 张（4K JPEG） |
| 格式 | GLB（glTF 2.0，非 Draco） |
| 体积 | 61.99 MB |

## ⚠️ 下载后需要合并

由于单次上传体积限制，模型被切成 3 卷存放：

```
models/
├── kungfu_frog.glb.part1   （约 19.7 MB）
├── kungfu_frog.glb.part2   （约 19.7 MB）
└── kungfu_frog.glb.part3   （约 19.7 MB）
```

**合并方法**（任选其一）：

**方式一：用脚本（推荐）**

```bash
node scripts/merge-frog.mjs
```

脚本会按顺序拼接并自动校验 SHA-256。

**方式二：命令行手动拼接**

```bash
# macOS / Linux
cat models/kungfu_frog.glb.part1 models/kungfu_frog.glb.part2 models/kungfu_frog.glb.part3 > models/kungfu_frog.glb

# Windows (PowerShell)
cmd /c copy /b models\kungfu_frog.glb.part1+models\kungfu_frog.glb.part2+models\kungfu_frog.glb.part3 models\kungfu_frog.glb
```

合并后的完整文件 SHA-256：

```
fbd6924a0cf7d09e31ae8cd31c7c2457541c52a2e472204031a4538fac1d8ca0
```

## 使用方式

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('models/kungfu_frog.glb', (gltf) => {
  scene.add(gltf.scene);
});
```

## 说明

- 标准 GLB，Y 轴朝上，底部对齐 y=0
- 模型为薄壳结构，渲染时建议设置 `material.side = THREE.DoubleSide`
- 面数接近 200 万，建议在移动端或低配设备上做减面（LOD）处理

## 文件结构

```
kungfu-frog/
├── README.md
├── assets/
│   └── kungfu-frog-preview.png
├── scripts/
│   └── merge-frog.mjs
└── models/
    ├── kungfu_frog.glb.part1
    ├── kungfu_frog.glb.part2
    └── kungfu_frog.glb.part3
```
