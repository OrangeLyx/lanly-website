# Lanly Contact Page Redesign

这是一个针对 [The Lanly Company 官网](https://lanly.com/) 及其 [Contact Us 页面](https://lanly.com/contact-us/) 的本地 redesign 作业。

## 可以做什么

可以。原页面适合作为 redesign 练习对象：它的业务信息比较完整，但整体属于传统工业 B2B 网站风格，信息密度高、导航层级深、表单较长，移动端和首次访问者的阅读路径还有优化空间。

## 网站与品牌观察

- Lanly 是一家成立于 1938 年的工业热处理设备制造商，强调长期行业经验和定制工程能力。
- 主要业务包括 Industrial Ovens、Industrial Dryers、Material Handling Equipment、Process Control Systems 和 Custom Heat Processing Equipment。
- 首页的核心定位是 “Ovens & Dryers for Industry” 和 “Turnkey Experts in Heat Processing”。
- 服务行业覆盖铝材、食品、化工、陶瓷、涂层、电气、钢铁、纺织等多个工业领域。
- 整体品牌应传达工程可靠性、生产稳定性、技术专业度和长期合作，而不只是普通制造业宣传。

## Contact Us 原页面观察

- 工业设备制造商的 B2B 联系页面，主要服务食品加工和工业生产客户。
- 顶部包含品牌、电话和邮箱；主导航包含多个产品和应用分类。
- 页面主体包含公司地址、电话、传真、邮箱和联系表单。
- 表单会询问公司、联系方式、产品、工艺、温度、除湿、生产线速度、周期时间、可用能源等信息。
- 页面底部包含地图和重复的公司联系方式。

## Redesign 方向

本作业先聚焦一个高质量的 Contact Us 单页原型：

1. 保留工业制造商可靠、专业的品牌气质。
2. 简化首屏导航，让用户更快理解“联系销售 / 获取工程咨询”的下一步。
3. 将联系方式、表单和地址地图重新分组，形成清晰的视觉层级。
4. 把长表单拆成易读的模块，并改善标签、必填提示和响应式布局。
5. 优先保证桌面端与移动端的可读性、键盘操作和基本表单可用性。

## 视觉规范

采用“深色 Hero + 白色内容区域 + 热橙色交互强调”的方向：

| 用途 | 颜色 |
| --- | --- |
| Deep Navy | `#101C2C` |
| Steel Gray | `#344454` |
| Heat Orange | `#F07832` |
| Light Gray | `#F3F5F7` |
| White | `#FFFFFF` |

橙色用于表达热能、工业炉和高温加工，也用于按钮、链接、焦点状态和关键交互。字体优先使用 Inter 或 Manrope，正文保持清晰易读，避免继续沿用原网站大面积棕红色背景。

## 本地运行

项目使用 React + Vite。先安装依赖，再启动本地开发服务器：

```bash
npm install
npm run dev
```

然后打开终端输出的本地地址，通常是 <http://localhost:5173>。

生产构建命令：

```bash
npm run build
```

当前页面入口：

- `/`：Homepage
- `/about/`：About The Company
- `/food-industry/`：Food Industry Applications
- `/food-oven-designs/`：Food Oven Designs
- `/contact-us/`：Contact Us
- `/service/`：Service

## 说明

本项目用于设计练习和本地展示，不代表 The Lanly Company 官方网站，也不提交真实联系表单。
