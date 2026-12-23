# Web 液态玻璃调研

## 设计判断和实现

- [Apple 设计指南](https://developer.apple.com/design/human-interface-guidelines/materials) 与 [WWDC25 · Meet Liquid Glass](https://developer.apple.com/videos/play/wwdc2025/219/) 介绍了材质和导航层的关系。本站让照片承载玻璃控件，代码、参数和导航文本保持平实底色。照片对比度差异很大，接入时仍需选择前景色。
- [Liquid Glass HQ](https://liquidglasshq.com/) 提供多种材质参考。展示站展示九种纹理，还允许将全部组件切换到同一个背景，方便比较高光、边缘及对比度。
- [ybouane/liquidglass](https://github.com/ybouane/liquidglass) 和 [AndrewPrifer/liquid-dom](https://github.com/AndrewPrifer/liquid-dom) 展示了借助 GPU 合成多层内容的路线。为简化 React 和服务端渲染的接入，本库选择浏览器的背景滤镜，不对整个页面做截图或重复绘制。
- [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) 和[控件文档](https://liquidglass.onemorethink.dev/docs) 将触控、弹性和光学反馈结合在一起。这里将交互状态和光学层分开。开关允许拖过中点再退回，释放时保留原值。滑块和开关继续使用原生表单元素。
- [shuding/liquid-glass](https://github.com/shuding/liquid-glass)、[OpenGlass](https://github.com/naturaldesignapp/openglass)、[rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) 和 [kwlck/liquid-glass-web](https://github.com/kwlck/liquid-glass-web) 展示了位移滤镜、背景副本和多种渲染方式。这里由圆角矩形的有符号距离求出边缘法线，编码至两条颜色通道，中心位移为零。浏览器支持情况决定能否看到完整折射。
- [shadcn 组件目录](https://ui.shadcn.com/docs/components) 用于对照 Web 控件的覆盖面。库内实现仅依赖 React 和 React DOM，示例图标使用 Lucide。

## 公开项目索引

用 GitHub 仓库搜索的名称、简介、主语言和 MIT 许可证元数据，从 500 条候选记录中筛选下列 100 个 Web 组件、光学效果与演示项目。关键词来自公开简介或仓库名，仅用于查找。上文是重点阅读记录，索引未逐项审计源码、运行效果或复核授权。没有将这些仓库的源码或素材打入组件包。

## TypeScript · 65

| 项目 | 简介中的技术或控件关键词 |
| --- | --- |
| [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass) | WebGL · React · button · switch |
| [rdev/liquid-glass-react](https://github.com/rdev/liquid-glass-react) | React |
| [AndrewPrifer/liquid-dom](https://github.com/AndrewPrifer/liquid-dom) | Liquid Glass |
| [0kzh/glisse](https://github.com/0kzh/glisse) | Liquid Glass |
| [iyinchao/liquid-glass-studio](https://github.com/iyinchao/liquid-glass-studio) | WebGPU · WebGL |
| [samasante/liquid-glass](https://github.com/samasante/liquid-glass) | React |
| [Glass-HQ/liquid-glass](https://github.com/Glass-HQ/liquid-glass) | Liquid Glass |
| [zakisheriff/Liquid-Glass](https://github.com/zakisheriff/Liquid-Glass) | React |
| [CruxGarden/plasma-ui](https://github.com/CruxGarden/plasma-ui) | React |
| [leefanv/liqui-design](https://github.com/leefanv/liqui-design) | WebGL · SVG · React · refraction |
| [einui/einui](https://github.com/einui/einui) | Liquid Glass |
| [Specy/liquid-glass](https://github.com/Specy/liquid-glass) | Liquid Glass |
| [LioRael/lenso-ui](https://github.com/LioRael/lenso-ui) | React |
| [unzoid/liquid-glass](https://github.com/unzoid/liquid-glass) | React · motion · refraction |
| [TuDouPn/LiquidGlass-Vue](https://github.com/TuDouPn/LiquidGlass-Vue) | WebGL · Vue · refraction |
| [PallavAg/liquid-glass-web-react](https://github.com/PallavAg/liquid-glass-web-react) | SVG · React · refraction |
| [opc8838-hub/cover-flow-showcase](https://github.com/opc8838-hub/cover-flow-showcase) | React · motion |
| [arya3d/liquid-glass-webgpu](https://github.com/arya3d/liquid-glass-webgpu) | WebGPU |
| [moekoelueker/open-glass-ui](https://github.com/moekoelueker/open-glass-ui) | CSS · React |
| [glincker/glinui](https://github.com/glincker/glinui) | CSS · React |
| [tomacco/amazing-glass](https://github.com/tomacco/amazing-glass) | React · Vue · Web Component |
| [MuhammadaliMS/liquid-glass](https://github.com/MuhammadaliMS/liquid-glass) | Web Component · button · nav · cards |
| [7uanf/glass-refraction](https://github.com/7uanf/glass-refraction) | SVG · CSS · React · refraction |
| [ObaidQatan/liquid-glass-component-library](https://github.com/ObaidQatan/liquid-glass-component-library) | React |
| [nordify/css-liquid-glass](https://github.com/nordify/css-liquid-glass) | WebGL · SVG · CSS · refraction |
| [lucaperullo/simple-liquid-glass](https://github.com/lucaperullo/simple-liquid-glass) | React · refraction |
| [pavlonekrasov/liquid-glass-web](https://github.com/pavlonekrasov/liquid-glass-web) | Liquid Glass |
| [JKerbin/premium-glassmorphism-react](https://github.com/JKerbin/premium-glassmorphism-react) | WebGL · React |
| [9und30/glassy-liquid](https://github.com/9und30/glassy-liquid) | React · Web Component · refraction |
| [nikexiaobai/liquid-glass-ui](https://github.com/nikexiaobai/liquid-glass-ui) | React · refraction |
| [rizzytoday/liquid-glass](https://github.com/rizzytoday/liquid-glass) | SVG · refraction |
| [creativoma/liquid-glass](https://github.com/creativoma/liquid-glass) | CSS · React |
| [StarKnightt/liquid-glass](https://github.com/StarKnightt/liquid-glass) | WebGL · React |
| [onurgultekin/vue-liquid-glass](https://github.com/onurgultekin/vue-liquid-glass) | Vue |
| [Zqysl/liquid-glass-webgl](https://github.com/Zqysl/liquid-glass-webgl) | WebGL |
| [aggarwal-h/liquikit](https://github.com/aggarwal-h/liquikit) | React · refraction |
| [remiangelo/reactGlass](https://github.com/remiangelo/reactGlass) | React |
| [yurkagon/react-liquid-glass-svg](https://github.com/yurkagon/react-liquid-glass-svg) | WebGL · SVG · React |
| [Tsdsj/liquid-glass-react](https://github.com/Tsdsj/liquid-glass-react) | React · refraction |
| [uixninja/tactile-glass-ui](https://github.com/uixninja/tactile-glass-ui) | WebGL · React · refraction |
| [Simonstorms/lore-glass](https://github.com/Simonstorms/lore-glass) | SVG · React · refraction |
| [clayharmon/webgl-liquid-glass](https://github.com/clayharmon/webgl-liquid-glass) | WebGL · CSS · shader · nav |
| [DevSam7t3/liquid-glass](https://github.com/DevSam7t3/liquid-glass) | SVG |
| [vwakesahu/liquid-components](https://github.com/vwakesahu/liquid-components) | React |
| [mortspace/liquid-glass-tip](https://github.com/mortspace/liquid-glass-tip) | button · tip |
| [Amir-Abushanab/liquid-glass-js](https://github.com/Amir-Abushanab/liquid-glass-js) | SVG |
| [jvreeken/glass-lens-react](https://github.com/jvreeken/glass-lens-react) | WebGL · SVG · React |
| [soontiago/liquid-glass-tab-bar](https://github.com/soontiago/liquid-glass-tab-bar) | WebGL · React · refraction |
| [MR-PR0G/LiquidGlass](https://github.com/MR-PR0G/LiquidGlass) | React · refraction |
| [yuwu2007/liquid-glass-dock](https://github.com/yuwu2007/liquid-glass-dock) | dock |
| [imsvidskiy/glass-surface](https://github.com/imsvidskiy/glass-surface) | Liquid Glass |
| [Surdeddd/liquidglassjs](https://github.com/Surdeddd/liquidglassjs) | refraction |
| [librecosta/liquid-glass](https://github.com/librecosta/liquid-glass) | SVG · React · refraction |
| [elysianx138/Vetra-UI](https://github.com/elysianx138/Vetra-UI) | Vue · motion |
| [Jole-19/liquid-glass-for-web](https://github.com/Jole-19/liquid-glass-for-web) | WebGL · CSS · React · refraction |
| [runvendo/fluidkit](https://github.com/runvendo/fluidkit) | React |
| [thanhphuchuynh/meniscus](https://github.com/thanhphuchuynh/meniscus) | React · optics |
| [Kerim-ARAT/ng-liquid-glass](https://github.com/Kerim-ARAT/ng-liquid-glass) | Angular |
| [benis-me/react-liquid-glass](https://github.com/benis-me/react-liquid-glass) | React · refraction |
| [SuDeeParke/liquid-glass-vue](https://github.com/SuDeeParke/liquid-glass-vue) | Vue |
| [DerTicek/react-liquid-glass-switch](https://github.com/DerTicek/react-liquid-glass-switch) | WebGL · React · refraction · switch · toggle |
| [thanhduykx/liquid-glass-button](https://github.com/thanhduykx/liquid-glass-button) | button |
| [lollipopkit/liquid-glass](https://github.com/lollipopkit/liquid-glass) | React · Vue · Svelte |
| [MahbodHastam/liquid-glass](https://github.com/MahbodHastam/liquid-glass) | WebGL · Vue |
| [zeroqs/liquid-toggle](https://github.com/zeroqs/liquid-toggle) | WebGL · React · shader · toggle |

## JavaScript · 23

| 项目 | 简介中的技术或控件关键词 |
| --- | --- |
| [dashersw/liquid-glass-js](https://github.com/dashersw/liquid-glass-js) | Liquid Glass |
| [shuding/liquid-glass](https://github.com/shuding/liquid-glass) | SVG · shader |
| [deepika-builds/liquid-glass](https://github.com/deepika-builds/liquid-glass) | SVG · refraction |
| [VII-Cae/hyalite--liquid-glass](https://github.com/VII-Cae/hyalite--liquid-glass) | WebGL · SVG · SDF · refraction |
| [Yousuf-developer/liquid-glass-carousel](https://github.com/Yousuf-developer/liquid-glass-carousel) | Three · shader · carousel |
| [Oliverrr2424/webgl-apple-liquid-glass](https://github.com/Oliverrr2424/webgl-apple-liquid-glass) | WebGL · SDF · refraction |
| [millkivey/liquid-glass](https://github.com/millkivey/liquid-glass) | refraction |
| [enabled404/prism-liquid-glass](https://github.com/enabled404/prism-liquid-glass) | WebGL · Three |
| [koirodev/liquid-web](https://github.com/koirodev/liquid-web) | React · Vue |
| [namipsg/liquid-glass-forge](https://github.com/namipsg/liquid-glass-forge) | WebGL · React · Vue · Angular · refraction |
| [Saviru/GlassiFy](https://github.com/Saviru/GlassiFy) | Web Component |
| [hilsetapp/Liquid-glass-studio](https://github.com/hilsetapp/Liquid-glass-studio) | CSS · button · nav · cards |
| [hwyuanzi/LiquidGlass-UI](https://github.com/hwyuanzi/LiquidGlass-UI) | Web Component · refraction |
| [tuliopc23/LiqUIdify](https://github.com/tuliopc23/LiqUIdify) | React |
| [shulya-tech/liquid-glass](https://github.com/shulya-tech/liquid-glass) | React · Vue · Svelte · Angular · refraction |
| [dpawlikowski/liquid-glass](https://github.com/dpawlikowski/liquid-glass) | WebGL · SVG · CSS · refraction |
| [sohumsuthar/liquid-glass](https://github.com/sohumsuthar/liquid-glass) | SVG · CSS · React · refraction |
| [reimar/glass-button](https://github.com/reimar/glass-button) | CSS · button |
| [cadmium228/RefractGL](https://github.com/cadmium228/RefractGL) | WebGPU · WebGL · shader · refraction |
| [whiteteebhf/liquid-glass-gl](https://github.com/whiteteebhf/liquid-glass-gl) | WebGL · refraction |
| [fflun/liquid-glass-template](https://github.com/fflun/liquid-glass-template) | Liquid Glass |
| [IshiakiZ/liquid-glass-web](https://github.com/IshiakiZ/liquid-glass-web) | CSS · refraction |
| [haohaoo3o/better-liquid-glass-css](https://github.com/haohaoo3o/better-liquid-glass-css) | SVG · CSS |

## CSS · 12

| 项目 | 简介中的技术或控件关键词 |
| --- | --- |
| [kevinbism/liquid-glass-effect](https://github.com/kevinbism/liquid-glass-effect) | CSS |
| [GANSGX/liquid-glass-css](https://github.com/GANSGX/liquid-glass-css) | CSS |
| [hasib41/liquid-glass-nav](https://github.com/hasib41/liquid-glass-nav) | SVG · SDF · nav |
| [waldbach/liquid-glass-css](https://github.com/waldbach/liquid-glass-css) | SVG · CSS · refraction |
| [javascript2025course-Oliver/liquid-glass-framework](https://github.com/javascript2025course-Oliver/liquid-glass-framework) | CSS |
| [dev-okazawa/liquid-glass-nav](https://github.com/dev-okazawa/liquid-glass-nav) | React · nav |
| [Dongsidaye/apple-liquid-glass-ui](https://github.com/Dongsidaye/apple-liquid-glass-ui) | WebGPU · WebGL |
| [superboyyy/liquid-glass-with-no-refraction](https://github.com/superboyyy/liquid-glass-with-no-refraction) | CSS · refraction |
| [bruceclng-cloud/reactive-liquid-glass](https://github.com/bruceclng-cloud/reactive-liquid-glass) | React |
| [Zerek-Cheng/vue-liquid-glass-style-form](https://github.com/Zerek-Cheng/vue-liquid-glass-style-form) | Vue |
| [KaimiEwl/liquid-glass-r3f](https://github.com/KaimiEwl/liquid-glass-r3f) | React · Three |
| [msingh17122000/Apple-Liquid-Glass-Using-HTML-CSS](https://github.com/msingh17122000/Apple-Liquid-Glass-Using-HTML-CSS) | CSS |
