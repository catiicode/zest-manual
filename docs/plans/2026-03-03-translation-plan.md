# GeoGebra 文档中英双语翻译计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 将 GeoGebra 英文文档系统翻译为中英双语文档，按优先级分批推进，并跟踪翻译进度。

**Architecture:** 英文原版文件在 `en/modules/ROOT/pages/` 下，翻译后的双语文件放在 `zh-en/modules/ROOT/pages/` 下，保持相同的目录结构和文件名。翻译遵循 `docs/translation-guide.md` 中的双语标记规范（`[.lang-en]`/`[.lang-zh]` 块）。每完成一批翻译，同步更新 `zh-en/modules/ROOT/nav.adoc` 导航文件。

**Tech Stack:** AsciiDoc, Antora 3.1, pnpm

---

## 翻译范围统计

| 类别 | 文件数 | 已翻译 | 剩余 |
|------|--------|--------|------|
| 根页面（主文档） | 80 | 78 | 2 |
| 命令分类页 | 22 | 22 | 0 |
| 命令详情页 | 501 | 501 | 0 |
| 工具分类页 | 20 | 20 | 0 |
| 工具详情页 | 125 | 125 | 0 |
| **总计** | **748** | **746** | **2** |

> 注：`broken.adoc` 和 `missing.adoc` 为系统生成的状态页，不需要翻译。`ToolsEN.adoc` 为英文专用工具索引页，不需要翻译。实际剩余仅 1 个可选文件。

### 已完成翻译的文件

- [x] `index.adoc`
- [x] `Algebra_View.adoc`
- [x] `Animation.adoc`
- [x] `Graphics_View.adoc`
- [x] `commands/Circle.adoc`

---

## 翻译优先级与分批计划

翻译按"用户使用频率"和"文档结构完整性"排列优先级，分为 10 个批次。

---

### Batch 1: 核心视图与界面基础（13 个文件）

用户入门最核心的页面，描述 GeoGebra 各个视图和基本界面。

**状态：** ✅ 已完成

**Files:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `Views.adoc` | ✅ |
| 2 | `3D_Graphics_View.adoc` | ✅ |
| 3 | `CAS_View.adoc` | ✅ |
| 4 | `Spreadsheet_View.adoc` | ✅ |
| 5 | `Probability_Calculator.adoc` | ✅ |
| 6 | `Construction_Protocol.adoc` | ✅ |
| 7 | `Input_Bar.adoc` | ✅ |
| 8 | `Toolbar.adoc` | ✅ |
| 9 | `Style_Bar.adoc` | ✅ |
| 10 | `Menubar.adoc` | ✅ |
| 11 | `Perspectives.adoc` | ✅ |
| 12 | `Navigation_Bar.adoc` | ✅ |
| 13 | `Sidebar.adoc` | ✅ |

**Step 1:** 逐个翻译上述文件，参照 `docs/template-page.adoc` 模板格式
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc` 添加新翻译的页面
**Step 3:** 运行 `pnpm run build` 验证构建无报错
**Step 4:** 提交代码 `git commit -m "docs: translate batch 1 - core views and interface"`

---

### Batch 2: 菜单系统（8 个文件）

GeoGebra 菜单栏的各个菜单说明。

**状态：** ✅ 已完成

**Files:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `File_Menu.adoc` | ✅ |
| 2 | `Edit_Menu.adoc` | ✅ |
| 3 | `View_Menu.adoc` | ✅ |
| 4 | `Perspectives_Menu.adoc` | ✅ |
| 5 | `Options_Menu.adoc` | ✅ |
| 6 | `Tools_Menu.adoc` | ✅ |
| 7 | `Window_Menu.adoc` | ✅ |
| 8 | `Help_Menu.adoc` | ✅ |

**Step 1:** 逐个翻译上述文件
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码 `git commit -m "docs: translate batch 2 - menu system"`

---

### Batch 3: 对象与数学概念（16 个文件）

GeoGebra 中各类数学对象的概念说明。

**状态：** ✅ 已完成

**Files:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `Objects.adoc` | ✅ |
| 2 | `General_Objects.adoc` | ✅ |
| 3 | `Geometric_Objects.adoc` | ✅ |
| 4 | `Points_and_Vectors.adoc` | ✅ |
| 5 | `Lines_and_Axes.adoc` | ✅ |
| 6 | `Conic_sections.adoc` | ✅ |
| 7 | `Functions.adoc` | ✅ |
| 8 | `Curves.adoc` | ✅ |
| 9 | `Inequalities.adoc` | ✅ |
| 10 | `Intervals.adoc` | ✅ |
| 11 | `Numbers_and_Angles.adoc` | ✅ |
| 12 | `Boolean_values.adoc` | ✅ |
| 13 | `Complex_Numbers.adoc` | ✅ |
| 14 | `Lists.adoc` | ✅ |
| 15 | `Matrices.adoc` | ✅ |
| 16 | `Texts.adoc` | ✅ |

**Step 1:** 逐个翻译上述文件
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码 `git commit -m "docs: translate batch 3 - objects and math concepts"`

---

### Batch 4: 对象操作与高级功能（18 个文件）

对象创建、属性修改、动画、脚本等高级操作。

**状态：** ✅ 已完成

**Files:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `Free_Dependent_and_Auxiliary_Objects.adoc` | ✅ |
| 2 | `Naming_Objects.adoc` | ✅ |
| 3 | `Labels_and_Captions.adoc` | ✅ |
| 4 | `Object_Properties.adoc` | ✅ |
| 5 | `Object_Position.adoc` | ✅ |
| 6 | `Change_Values.adoc` | ✅ |
| 7 | `Selecting_objects.adoc` | ✅ |
| 8 | `Context_Menu.adoc` | ✅ |
| 9 | `Properties_Dialog.adoc` | ✅ |
| 10 | `Redefine_Dialog.adoc` | ✅ |
| 11 | `Conditional_Visibility.adoc` | ✅ |
| 12 | `Dynamic_Colors.adoc` | ✅ |
| 13 | `Layers.adoc` | ✅ |
| 14 | `Tracing.adoc` | ✅ |
| 15 | `Point_Capturing.adoc` | ✅ |
| 16 | `Action_Objects.adoc` | ✅ |
| 17 | `Scripting.adoc` | ✅ |
| 18 | `Tooltips.adoc` | ✅ |

**Step 1:** 逐个翻译上述文件
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码 `git commit -m "docs: translate batch 4 - object operations and advanced features"`

---

### Batch 5: 其他根页面与工具/命令索引（13 个文件）

剩余的根页面，包括导出、打印、设置、工具创建等。

**状态：** ✅ 已完成

**Files:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `Commands.adoc` | ✅ |
| 2 | `Tools.adoc` | ✅ |
| 3 | `Customizing_the_Graphics_View.adoc` | ✅ |
| 4 | `Settings_Dialog.adoc` | ✅ |
| 5 | `Keyboard_Shortcuts.adoc` | ✅ |
| 6 | `Predefined_Functions_and_Operators.adoc` | ✅ |
| 7 | `LaTeX.adoc` | ✅ |
| 8 | `Advanced_Features.adoc` | ✅ |
| 9 | `Accessibility.adoc` | ✅ |
| 10 | `Export_Graphics_Dialog.adoc` | ✅ |
| 11 | `Export_Worksheet_Dialog.adoc` | ✅ |
| 12 | `Export_to_LaTeX_PGF_PSTricks_and_Asymptote.adoc` | ✅ |
| 13 | `Printing_Options.adoc` | ✅ |

> 注：以下文件不翻译：`broken.adoc`（系统链接检查）、`missing.adoc`（系统状态）、`ToolsEN.adoc`（英文工具名列表）、`GeoGebra_5_0_Desktop_vs_Web_and_Tablet_App.adoc`（版本对比，参考价值较低）、`Imaginary_Function.adoc`/`Real_Function.adoc`/`nCr_Function.adoc`/`nPr_Function.adoc`（极短的函数说明页，可选翻译）、`Tool_Creation_Dialog.adoc`/`Tool_Manager_Dialog.adoc`（工具创建相关，可选翻译）。

**Step 1:** 逐个翻译上述文件
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码 `git commit -m "docs: translate batch 5 - remaining root pages and indexes"`

---

### Batch 6: 工具分类页 + 常用工具详情（36 个文件）

20 个工具分类页 + 16 个最常用的工具详情页。

**状态：** ✅ 已完成

**Files — 工具分类页（20 个）:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `tools/Movement_Tools.adoc` | ✅ |
| 2 | `tools/Point_Tools.adoc` | ✅ |
| 3 | `tools/Line_Tools.adoc` | ✅ |
| 4 | `tools/Special_Line_Tools.adoc` | ✅ |
| 5 | `tools/Polygon_Tools.adoc` | ✅ |
| 6 | `tools/Circle_and_Arc_Tools.adoc` | ✅ |
| 7 | `tools/Conic_Section_Tools.adoc` | ✅ |
| 8 | `tools/Measurement_Tools.adoc` | ✅ |
| 9 | `tools/Transformation_Tools.adoc` | ✅ |
| 10 | `tools/Special_Object_Tools.adoc` | ✅ |
| 11 | `tools/Action_Object_Tools.adoc` | ✅ |
| 12 | `tools/General_Tools.adoc` | ✅ |
| 13 | `tools/CAS_Tools.adoc` | ✅ |
| 14 | `tools/Spreadsheet_Tools.adoc` | ✅ |
| 15 | `tools/3D_Graphics_Tools.adoc` | ✅ |
| 16 | `tools/Custom_Tools.adoc` | ✅ |
| 17 | `tools/Graphics_Tools.adoc` | ✅ |
| 18 | `tools/Multiple_Variable_Analysis.adoc` | ✅ |
| 19 | `tools/One_Variable_Analysis.adoc` | ✅ |
| 20 | `tools/Two_Variable_Regression_Analysis.adoc` | ✅ |

**Files — 常用工具详情（16 个）:**
| # | 文件 | 状态 |
|---|------|------|
| 21 | `tools/Move.adoc` | ✅ |
| 22 | `tools/Point.adoc` | ✅ |
| 23 | `tools/Line.adoc` | ✅ |
| 24 | `tools/Segment.adoc` | ✅ |
| 25 | `tools/Ray.adoc` | ✅ |
| 26 | `tools/Polygon.adoc` | ✅ |
| 27 | `tools/Circle_with_Center_through_Point.adoc` | ✅ |
| 28 | `tools/Perpendicular_Line.adoc` | ✅ |
| 29 | `tools/Parallel_Line.adoc` | ✅ |
| 30 | `tools/Angle.adoc` | ✅ |
| 31 | `tools/Reflect_about_Line.adoc` | ✅ |
| 32 | `tools/Translate_by_Vector.adoc` | ✅ |
| 33 | `tools/Slider.adoc` | ✅ |
| 34 | `tools/Text.adoc` | ✅ |
| 35 | `tools/Image.adoc` | ✅ |
| 36 | `tools/Pen.adoc` | ✅ |

**Step 1:** 翻译工具分类页（参照 `docs/template-page.adoc`）
**Step 2:** 翻译常用工具详情页
**Step 3:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 4:** 运行 `pnpm run build` 验证
**Step 5:** 提交代码 `git commit -m "docs: translate batch 6 - tool categories and common tools"`

---

### Batch 7: 剩余工具详情页（100 个文件）

剩余的全部工具详情页。

**状态：** ✅ 已完成

**Files:** `tools/` 目录下除 Batch 6 已翻译的 36 个文件外的全部工具详情页（约 100 个文件）。

包括但不限于：
- 点工具：`Point_on_Object.adoc`, `Attach_Detach_Point.adoc`, `Intersect.adoc`
- 线工具：`Segment_with_Given_Length.adoc`, `Polyline.adoc`, `Vector.adoc`, `Vector_from_Point.adoc`
- 特殊线：`Tangents.adoc`, `Polar_or_Diameter_Line.adoc`, `Best_Fit_Line.adoc`, `Locus.adoc`
- 多边形：`Regular_Polygon.adoc`, `Rigid_Polygon.adoc`, `Vector_Polygon.adoc`
- 圆弧：`Circle_with_Center_and_Radius.adoc`, `Circle_through_3_Points.adoc`, `Semicircle.adoc`, `Circular_Arc.adoc`, `Circular_Sector.adoc`, `Circumcircular_Arc.adoc`, `Circumcircular_Sector.adoc`, `Compass.adoc`
- 圆锥曲线：`Ellipse.adoc`, `Hyperbola.adoc`, `Parabola.adoc`, `Conic_through_5_Points.adoc`
- 测量：`Distance_or_Length.adoc`, `Area.adoc`, `Angle_with_Given_Size.adoc`, `Angle_Bisector.adoc`
- 变换：`Reflect_about_Point.adoc`, `Reflect_about_Circle.adoc`, `Rotate_around_Point.adoc`, `Dilate_from_Point.adoc`
- 特殊对象：`Freehand_Shape.adoc`, `Freehand_Function.adoc`, `Relation.adoc`
- 行为对象：`Check_Box.adoc`, `Input_Box.adoc`, `Button.adoc`
- 通用：`Move_Graphics_View.adoc`, `Zoom_In.adoc`, `Zoom_Out.adoc`, `Show_Hide_Object.adoc`, `Show_Hide_Label.adoc`, `Copy_Visual_Style.adoc`, `Delete.adoc`, `Select_Objects.adoc`
- CAS 工具：`Evaluate.adoc`, `Numeric.adoc`, `Substitute.adoc`, `Expand.adoc`, `Factor.adoc`, `Solve.adoc`, `Solve_Numerically.adoc`, `Derivative.adoc`, `Integral.adoc`
- 电子表格：`Record_to_Spreadsheet.adoc`, `List.adoc`, `Matrix.adoc`, `Count.adoc`
- 3D：`Rotate_3D_Graphics_View.adoc`, `Plane.adoc`, `Plane_through_3_Points.adoc`, `Prism.adoc`, `Pyramid.adoc`, `Cone.adoc`, `Cylinder.adoc`, `Sphere_with_Center_through_Point.adoc`, `Sphere_with_Center_and_Radius.adoc`, `Net.adoc`, `Cube.adoc`, `Regular_Tetrahedron.adoc`, `Extrude_to_Prism_or_Cylinder.adoc`, `Extrude_to_Pyramid_or_Cone.adoc`, `Surface_of_Revolution.adoc`, `Rotate_around_Line.adoc`, `Reflect_about_Plane.adoc`, `Circle_with_Axis_through_Point.adoc`, `Circle_with_Center_Radius_and_Direction.adoc`
- 函数分析：`Function_Inspector.adoc`, `Extremum.adoc`, `Roots.adoc`, `Maximum.adoc`, `Minimum.adoc`

**Step 1:** 按工具类别分组翻译
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码 `git commit -m "docs: translate batch 7 - remaining tool pages"`

---

### Batch 8: 命令分类页 + 核心命令（62 个文件）

22 个命令分类页 + 40 个最常用的命令详情页。

**状态：** ✅ 已完成

**Files — 命令分类页（22 个）:**
| # | 文件 | 状态 |
|---|------|------|
| 1 | `commands/Geometry_Commands.adoc` | ✅ |
| 2 | `commands/Algebra_Commands.adoc` | ✅ |
| 3 | `commands/Functions_and_Calculus_Commands.adoc` | ✅ |
| 4 | `commands/3D_Commands.adoc` | ✅ |
| 5 | `commands/Statistics_Commands.adoc` | ✅ |
| 6 | `commands/Probability_Commands.adoc` | ✅ |
| 7 | `commands/List_Commands.adoc` | ✅ |
| 8 | `commands/Vector_and_Matrix_Commands.adoc` | ✅ |
| 9 | `commands/Text_Commands.adoc` | ✅ |
| 10 | `commands/Logic_Commands.adoc` | ✅ |
| 11 | `commands/Conic_Commands.adoc` | ✅ |
| 12 | `commands/Chart_Commands.adoc` | ✅ |
| 13 | `commands/Transformation_Commands.adoc` | ✅ |
| 14 | `commands/Scripting_Commands.adoc` | ✅ |
| 15 | `commands/Spreadsheet_Commands.adoc` | ✅ |
| 16 | `commands/GeoGebra_Commands.adoc` | ✅ |
| 17 | `commands/Discrete_Math_Commands.adoc` | ✅ |
| 18 | `commands/Optimization_Commands.adoc` | ✅ |
| 19 | `commands/Financial_Commands.adoc` | ✅ |
| 20 | `commands/CAS_Specific_Commands.adoc` | ✅ |
| 21 | `commands/CAS_Restricted_Commands.adoc` | ✅ |
| 22 | `commands/CAS_View_Supported_Geometry_Commands.adoc` | ✅ |

**Files — 核心几何命令（20 个）:**
| # | 文件 | 状态 |
|---|------|------|
| 23 | `commands/Point.adoc` | ✅ |
| 24 | `commands/Line.adoc` | ✅ |
| 25 | `commands/Segment.adoc` | ✅ |
| 26 | `commands/Ray.adoc` | ✅ |
| 27 | `commands/Polygon.adoc` | ✅ |
| 28 | `commands/Angle.adoc` | ✅ |
| 29 | `commands/Distance.adoc` | ✅ |
| 30 | `commands/Midpoint.adoc` | ✅ |
| 31 | `commands/Intersect.adoc` | ✅ |
| 32 | `commands/Slope.adoc` | ✅ |
| 33 | `commands/PerpendicularLine.adoc` | ✅ |
| 34 | `commands/ParallelLine.adoc` | ✅ |
| 35 | `commands/Tangent.adoc` | ✅ |
| 36 | `commands/Area.adoc` | ✅ |
| 37 | `commands/Length.adoc` | ✅ |
| 38 | `commands/Ellipse.adoc` | ✅ |
| 39 | `commands/Hyperbola.adoc` | ✅ |
| 40 | `commands/Parabola.adoc` | ✅ |
| 41 | `commands/AngleBisector.adoc` | ✅ |
| 42 | `commands/PerpendicularBisector.adoc` | ✅ |

**Files — 核心代数/函数命令（20 个）:**
| # | 文件 | 状态 |
|---|------|------|
| 43 | `commands/Solve.adoc` | ✅ |
| 44 | `commands/Solutions.adoc` | ✅ |
| 45 | `commands/Root.adoc` | ✅ |
| 46 | `commands/Factor.adoc` | ✅ |
| 47 | `commands/Expand.adoc` | ✅ |
| 48 | `commands/Simplify.adoc` | ✅ |
| 49 | `commands/Derivative.adoc` | ✅ |
| 50 | `commands/Integral.adoc` | ✅ |
| 51 | `commands/Limit.adoc` | ✅ |
| 52 | `commands/Sum.adoc` | ✅ |
| 53 | `commands/Product.adoc` | ✅ |
| 54 | `commands/Sequence.adoc` | ✅ |
| 55 | `commands/Function.adoc` | ✅ |
| 56 | `commands/If.adoc` | ✅ |
| 57 | `commands/Max.adoc` | ✅ |
| 58 | `commands/Min.adoc` | ✅ |
| 59 | `commands/GCD.adoc` | ✅ |
| 60 | `commands/LCM.adoc` | ✅ |
| 61 | `commands/Polynomial.adoc` | ✅ |
| 62 | `commands/Substitute.adoc` | ✅ |

**Step 1:** 翻译命令分类页（参照 `docs/template-command.adoc`）
**Step 2:** 翻译核心命令详情页
**Step 3:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 4:** 运行 `pnpm run build` 验证
**Step 5:** 提交代码 `git commit -m "docs: translate batch 8 - command categories and core commands"`

---

### Batch 9: 几何 + 代数 + 函数/微积分命令（约 170 个文件）

翻译几何、代数、函数与微积分三大类命令详情页（排除 Batch 8 已翻译的）。

**状态：** ✅ 已完成

**Files — 几何命令（约 46 个剩余）:**
`commands/` 中属于 Geometry_Commands 的剩余文件，包括：`AffineRatio`, `Arc`, `AreCollinear`, `AreConcurrent`, `AreConcyclic`, `AreCongruent`, `AreEqual`, `AreParallel`, `ArePerpendicular`, `Barycenter`, `Centroid`, `CircularArc`, `CircularSector`, `CircumcircularArc`, `CircumcircularSector`, `Circumference`, `ClosestPoint`, `ClosestPointRegion`, `CrossRatio`, `Cubic`, `Difference`, `Direction`, `Envelope`, `Incircle`, `InteriorAngles`, `IntersectPath`, `IsInRegion`, `IsTangent`, `LocusEquation`, `Locus`, `PathParameter`, `Perimeter`, `PointIn`, `Polyline`, `Prove`, `ProveDetails`, `Radius`, `RandomPointIn`, `RigidPolygon`, `Sector`, `Semicircle`, `TriangleCenter`, `TriangleCurve`, `Trilinear`, `Union`, `Type`, `Vertex`

**Files — 代数命令（约 48 个剩余）:**
`commands/` 中属于 Algebra_Commands 的剩余文件，包括：`Assume`, `BinomialCoefficient`, `Coefficients`, `CommonDenominator`, `CompleteSquare`, `ComplexRoot`, `ContinuedFraction`, `Degree`, `Denominator`, `Div`, `Division`, `Divisors`, `DivisorsList`, `DivisorsSum`, `Eliminate`, `ExtendedGCD`, `Factors`, `FromBase`, `GeometricMean`, `HarmonicMean`, `IFactor`, `IsFactored`, `IsInteger`, `IsPrime`, `LeftSide`, `Mean`, `MixedNumber`, `Mod`, `ModularExponent`, `NSolutions`, `NSolve`, `NextPrime`, `Normalize`, `Numerator`, `Numeric`, `ParseToNumber`, `PartialFractions`, `PlotSolve`, `PreviousPrime`, `PrimeFactors`, `RandomBetween`, `RandomPolynomial`, `Rationalize`, `RightSide`, `SolveCubic`, `SolveQuartic`, `ToBase`, `Vertex`

**Files — 函数/微积分命令（约 58 个剩余）:**
`commands/` 中属于 Functions_and_Calculus_Commands 的剩余文件，包括：`Asymptote`, `Curvature`, `CurvatureVector`, `Curve`, `DataFunction`, `Extremum`, `ImplicitCurve`, `ImplicitDerivative`, `InflectionPoint`, `IntegralBetween`, `IntegralSymbolic`, `Invert`, `InverseLaplace`, `IsVertexForm`, `Iteration`, `IterationList`, `Laplace`, `LeftSum`, `LimitAbove`, `LimitBelow`, `LowerSum`, `NDerivative`, `NIntegral`, `NInvert`, `NSolveODE`, `OsculatingCircle`, `ParametricDerivative`, `ParseToFunction`, `RectangleSum`, `RemovableDiscontinuity`, `RootList`, `Roots`, `SlopeField`, `SolveODE`, `Spline`, `TaylorPolynomial`, `ToComplex`, `ToExponential`, `ToPoint`, `ToPolar`, `TrapezoidalSum`, `TrigCombine`, `TrigExpand`, `TrigSimplify`, `UpperSum` 等

**Step 1:** 按子类别分组翻译
**Step 2:** 更新 `zh-en/modules/ROOT/nav.adoc`
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 提交代码（可分多次提交按子类别）

---

### Batch 10: 统计 + 概率 + 其他所有命令（约 330 个文件）

翻译全部剩余命令详情页。

**状态：** ✅ 已完成

按子类别划分：

| 子类别 | 约文件数 |
|--------|----------|
| 统计命令 (Statistics) | ~70 |
| 概率命令 (Probability) | ~50 |
| 列表命令 (List) | ~35 |
| 向量/矩阵命令 (Vector/Matrix) | ~25 |
| 文本命令 (Text) | ~25 |
| 圆锥曲线命令 (Conic) | ~15 |
| 图表命令 (Chart) | ~15 |
| 脚本命令 (Scripting) | ~60 |
| 电子表格命令 (Spreadsheet) | ~8 |
| 逻辑命令 (Logic) | ~8 |
| GeoGebra 系统命令 | ~8 |
| 变换命令 (Transformation) | ~6 |
| 离散数学命令 | ~6 |
| 优化命令 | ~2 |
| 金融命令 | ~5 |
| CAS 专属命令 | ~10 (未被其他类覆盖的) |
| 3D 命令 (未被几何类覆盖的) | ~15 |

> 注：许多命令同时属于多个分类。实际去重后的剩余文件约 330 个。

**Step 1:** 按子类别逐批翻译
**Step 2:** 每完成一个子类别就更新导航并提交
**Step 3:** 运行 `pnpm run build` 验证
**Step 4:** 分多次提交

---

## 翻译执行规范

### 每个文件的翻译步骤

1. **读取英文原版**：`en/modules/ROOT/pages/{file}`
2. **创建双语文件**：`zh-en/modules/ROOT/pages/{file}`，按翻译规范格式化
3. **必须遵循的格式**：
   - 文件头：`= English Title / 中文标题` + `:page-en: Original_File_Name`
   - 段落：`[.lang-en]` / `[.lang-zh]` 块
   - 标题：`== English / 中文` 双语并列
   - 命令语法行不翻译
   - 界面元素首次出现用 `中文 (English)` 格式
4. **参考模板**：
   - 普通页面：`docs/template-page.adoc`
   - 命令页面：`docs/template-command.adoc`
5. **参考翻译规范**：`docs/translation-guide.md`

### 导航文件更新

每完成一批翻译后，更新 `zh-en/modules/ROOT/nav.adoc` 添加对应条目。格式参照：
```asciidoc
* xref:PageName.adoc[中文名 / English Name]
```

### 构建验证

```bash
pnpm run build
```

检查无报错后提交。如有异常，用 `node generate.js` 运行验证脚本检查双语块匹配。

---

## 进度追踪

本文档既是翻译计划，也是进度追踪文件。翻译时：

1. 将文件状态从 ⬜ 更新为 ✅（已完成）或 🔄（进行中）
2. 将 Batch 状态从 "⬜ 未开始" 更新为 "🔄 进行中" 或 "✅ 已完成"
3. 每次恢复翻译工作时，先读取本文件确认当前进度

### 整体进度

| 批次 | 描述 | 文件数 | 状态 |
|------|------|--------|------|
| 已完成 | 首批翻译样例 | 5 | ✅ 已完成 |
| Batch 1 | 核心视图与界面基础 | 13 | ✅ 已完成 |
| Batch 2 | 菜单系统 | 8 | ✅ 已完成 |
| Batch 3 | 对象与数学概念 | 16 | ✅ 已完成 |
| Batch 4 | 对象操作与高级功能 | 18 | ✅ 已完成 |
| Batch 5 | 其他根页面与索引 | 13 | ✅ 已完成 |
| Batch 6 | 工具分类页 + 常用工具 | 36 | ✅ 已完成 |
| Batch 7 | 剩余工具详情页 | 100 | ✅ 已完成 |
| Batch 8 | 命令分类页 + 核心命令 | 62 | ✅ 已完成 |
| Batch 9 | 几何/代数/函数命令 | 170 | ✅ 已完成 |
| Batch 10 | 统计/概率/其他命令 | 330 | ✅ 已完成 |
| **总计** | | **~771** | |
