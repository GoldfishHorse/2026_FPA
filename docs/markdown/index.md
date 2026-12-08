# Markdown 语法及应用

!!! note
    本文整理自浙江大学竺可桢学院 2023 年秋冬学期“实用技能拾遗”第三讲《Markdown 语法及应用》，并参考对应的讲座录音整理文字。原讲者：[@TonyCrane](https://github.com/TonyCrane)。参见[原版幻灯片](https://slides.tonycrane.cc/PracticalSkillsTutorial/2023-fall-ckc/lec3/)、[幻灯片 Markdown 源码](https://github.com/TonyCrane/PracticalSkillsTutorial/blob/master/slides/src/lec3.md)与[讲座回放 BV1pu4y1j7kA](https://www.bilibili.com/video/BV1pu4y1j7kA)。

    <img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/cover.png" alt="原版封面" style="display: block; margin: 0 auto; max-width: 100%;">

写一份实验报告、整理阅读笔记、维护 GitHub 仓库的 README，乃至制作个人网站，都会涉及到使用 Markdown 进行排版。[Markdown](https://en.wikipedia.org/wiki/Markdown) <img src="./graph/Markdown-mark.svg" width="25"> 是用来解决这样的问题：怎样在记录文字的同时，清楚地表达标题、段落、表格、列表和代码等结构？诚然，直接编写 HTML 能够实现这些效果，然而这写起来实在过于麻烦。Markdown 可以做到用少量标记符号描述文档结构，十分地简洁、易于上手和使用，并且，它可以轻松转换为 HTML、PDF 等，满足不同的发布需求。

举一个简单的例子，下列几行文字已经是一份完整的 Markdown 文档：

```markdown
# 一份阅读笔记

## 主要结论

这是一份关于 **C程** 的笔记。

- 阅读教材
- 整理证明
- 记录[参考资料](https://www.bilibili.com/video/BV1GJ411x7h7/)
```

我们使用普通文本编辑器输入上述内容，保存为 `note.md` 后，支持 Markdown 的网站或软件则会将它显示为包含标题、加粗文字、列表和超链接的页面。如下所示：


<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">

<h1>一份阅读笔记</h1>

<h2>主要结论</h2>

<p>这是一份关于 <strong>C程</strong> 的笔记。</p>

<ul>
  <li>阅读教材</li>
  <li>整理证明</li>
  <li>记录<a href="https://www.bilibili.com/video/BV1GJ411x7h7/">参考资料</a></li>
</ul>

</div>

关于如何让一份 `.md` 源文件显示为上面的样子，请见后文的[选择编辑器与解析工具](#md_tools)。

!!! tip
    2016 年，浙江大学 CC98 论坛正式推出了使用 Markdown 发帖的新功能：【集思广益】CC98 Markdown 功能说明与反馈 <https://www.cc98.org/topic/4625904> 复制本链接到浏览器或者打开【CC98】微信小程序查看~
    后来，这一功能也得到了陆续改进和完善。
    ~~大家学会了 Markdown 后，可以快乐地换种方式水贴啦~~


## Markdown 简介

### 起源与设计目标

2004 年，John Gruber 发布了 [Markdown](https://daringfireball.net/projects/markdown) 的最初说明。他对 Markdown 的目标有一句简洁的概括：

> Markdown is intended to be as easy-to-read and easy-to-write as is feasible.

在设计之初，Markdown 借鉴了纯文本电子邮件中的书写习惯：行首使用简短符号，例如 `-` 或 `+` 表示列表，使用星号表示强调，用空行区分段落。所以，打开 Markdown 源文件时，即使尚未进行转换，读者也能够辨认内容之间的关系。

Markdown 属于轻量级标记语言（markup language）。所谓“标记语言”，指的是通过文本中的特定符号说明内容的结构和含义。显示网页的 [HTML](https://en.wikipedia.org/wiki/HTML)（Hypertext Markup Language） 也是标记语言：它通过 `<h1>`、`<p>`、`<ul>`、`<li>` 等标签表示标题、段落和列表；但 HTML 有非常多的标签，写起来也往往十分麻烦。Markdown 里，这些结构对应较短的写法，我们能够直接在纯文本中完成写作。

Markdown 能方便地直接转换成 HTML，见下例：

```markdown
# This is a heading
## This is a sub-heading

This is a paragraph. and:

- *emphasis*
- **strong importance**
- `code`
- [links](some/url)
```

经过解析器转换，可以得到与之对应的 HTML：

```html
<h1>This is a heading</h1>
<h2>This is a sub-heading</h2>
<p>This is a paragraph. and:</p>
<ul>
  <li><em>emphasis</em></li>
  <li><strong>strong importance</strong></li>
  <li><code>code</code></li>
  <li><a href="some/url">links</a></li>
</ul>
```
### 结构与样式：Markdown、HTML 和 CSS

 Markdown 是一种标记语言，而非排版语言；因此，本质上它只提供结构，并不决定视觉上的任何效果。这里，我们必须要把文档的*结构*和视觉上的*样式*分开理解。

 比如，我们在 Markdown 中写下 `## 主要结论` ，指定一段文字属于二级标题；转换后的 HTML 对应 `<h2>主要结论</h2>` 。然而，标题显示多大、使用什么字体、采用什么颜色，则由网页的 [CSS](https://en.wikipedia.org/wiki/CSS)（Cascading Style Sheets，层叠样式表）决定。

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/essential.png" alt="Markdown、HTML 与 CSS 之间的关系" style="max-width: 100%;"></p>

<p style="text-align: center;"><small>Credit: <a href="https://github.com/TonyCrane">TonyCrane</a></small></p>

所以，同一份 Markdown 文件，上传到 GitHub、放进个人笔记软件，或用于网站页面，都可以拥有不同的视觉效果。这种分工也让文档易于维护。一组笔记可以统一更换网站主题，无须逐篇修改标题和段落；此外，配合 Git 使用，也可以直接比较 `.md` 文件中的文字变化（见 [Git、GitHub 与开源基础](../git/index.md)）。

### 不同的 Markdown 语法

Gruber 最初的语法说明篇幅较短，对一些细节没有给出完整的解析规则。随着不同工具和网站分别实现 Markdown，支持的语法也逐渐出现了细微差别。

后来，[CommonMark](https://spec.commonmark.org/) 对语法细节作了系统规定，规范中附有大量输入、输出示例。2016 年前后，CommonMark 与 GitHub Flavored Markdown 等规范进一步发展，使不同程序之间的兼容性有了更清晰的依据。一些可以参考的主要规范和文档有：

- [John Gruber 的原始 Markdown 说明](https://daringfireball.net/projects/markdown)，介绍最早的语法与设计思路。
- [CommonMark 规范](https://spec.commonmark.org/0.30/)，详细定义标题、段落、列表、代码块等基础语法。
- [GitHub Flavored Markdown（GFM）](https://github.github.com/gfm/)，在 CommonMark 基础上添加表格、任务列表、删除线和自动链接等功能，应用于 GitHub 的 README、Issue、Pull Request 等页面。
- [Pandoc 的 Markdown 规范](https://pandoc.org/MANUAL.html#pandocs-markdown)，服务于跨格式文档转换，拥有自己的扩展规则。
- [Typora 的 Markdown Reference](https://support.typora.io/Markdown-Reference/)，描述 Typora 编辑器所实现的语法。

当然，一些最常见的基础语法都是通用的，下面先以 CommonMark 为基础介绍这些基础语法，然后再介绍其它的一些扩展。

## Markdown 的基础语法

### 标题

Markdown 最常用的标题写法称为 “ATX 标题”：在行首写一至六个 `#`，随后留一个空格（注意空格必须要有），再写标题正文。`#` 的数量代表标题的层级。

```markdown
# 一级标题
## 二级标题
### 三级标题
#### 四级标题
##### 五级标题
###### 六级标题
```

相应的 HTML 标签依次为 `<h1>` 到 `<h6>`。样式类似于下面这样：


<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<h1>一级标题</h1>
<h2>二级标题</h2>
<h3>三级标题</h3>
<h4>四级标题</h4>
<h5>五级标题</h5>
<h6>六级标题</h6>
</div>

另一种写法叫 Setext 标题。文字下一行的 `=` 表示一级标题，`-` 表示二级标题（符号重复一次或者多次均可）

```markdown
一级标题
======

二级标题
------
```

Setext 只能表示前两级标题。ATX 可提供完整的六级结构，因而更适合需要多层次标题的文章。写作时可以使用一个一级标题作为文章标题，再依次使用二、三级标题划分章节。标题层级负责描述内容关系，显示大小则由样式调整。

### 段落、空行与换行

Markdown 中，*空行*表示开始新的段落。例如：

```markdown
这是第一段的第一句话。这是第一段的第二句话。

这是第二段。
```

一个完整段落对应的 HTML  `<p>` 标签。CSS 对段落设置的上下间距，会让这两段文字在页面上分开。

!!! note
    如果直接在 Markdown 源文件里按 ++enter++ 换行、但没有空一行，产生的是”软换行（soft line break）”：
    ```markdown
    这是同一段中的第一行。
    这是同一段中的第二行。
    ```
    在 Markdown 中，这两句话仍然是同一个段落里的。“软换行”一般会被解析成空格符。


若希望同一段文字在某个位置明确换行，可以在前一行末尾输入两个空格，或使用行末反斜杠。这种写法称为“硬换行（hard line break）”，对应 HTML 的 `<br>`：

````markdown
第一行文字。  
第二行文字。
````

上述代码中，“第一行文字。”后面有两个不可见的空格。也可以这么写：

```markdown
第一行文字。\
第二行文字。
```


空格还有另一条规则：Markdown 中，多个连续的普通空格会合并成一个。若需要插入具有明确宽度的一段空格，只能手写 HTML，例如 `&nbsp;`（不换行空格）和 `&emsp;`（较宽的空格） 。


### 引用块

引用块以 `>` 开头，用于突出显示重要信息、或者引用一些其他人的句子。引用内也可以放入标题、列表和段落等。连续使用多个 `>`，便能形成嵌套引用：

```markdown
> ## Quote
> 第二行
> > 第二层引用
>
> 回到第一层引用

退出引用，开始新的正文段落。
```

其样式如下：


<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<blockquote>
  <h2>Quote</h2>
  <p>第二行</p>
  <blockquote>
    <p>第二层引用</p>
  </blockquote>
  <p>回到第一层引用</p>
</blockquote>
<p>退出引用，开始新的正文段落。</p>
</div>



### 无序列表

无序列表可以用 `-`、`+` 或 `*` 引入列表项（这三种符号任选一个均可），符号后面要留一个空格，例如：

```markdown
- 安装 Git
- 创建项目
- 编写 README
```

列表可以逐层嵌套，只需要相对外层缩进，就可以表示嵌套一层的列表。如下例：

```markdown
* 第一层
    + 第二层
        * 第三层
    + 第二层
* 第一层
```

其样式如：


<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
 <ul>
  <li>第一层
    <ul>
      <li>第二层
        <ul>
          <li>第三层</li>
        </ul>
      </li>
      <li>第二层</li>
    </ul>
  </li>
  <li>第一层</li>
</ul>
</div>

缩进也可以帮我们用于确定一段内容属于哪一个列表项，见下例：

```markdown
- 下载软件
- 配置环境

  在配置时确认程序已经加入 PATH。

  随后重新打开终端。
- 检查版本
```

“配置环境”“在配置时确认程序已经加入 PATH”“随后重新打开终端” 这三段属于同一个列表项。当然，列表项内部也可以继续嵌入代码块、引用块等等。


### 有序列表

有序列表以数字加英文句点（`1.`）或右括号（`1)`）开始，后面接一个空格：

```markdown
1. 下载源文件
2. 修改内容
3. 提交更改
```


在 CommonMark 中，第一个列表项的数字决定起始编号。例如，若首项以 `5.` 开始，那么后续条目按顺序编号就是 6、7，……。

有序列表与无序列表可以互相嵌套：

```markdown
1. 准备文件
   - README.md
   - images/
2. 编写内容
   - 标题与段落
   - 图片与链接
3. 检查显示效果
```

样式例如：


<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<ol>
  <li>准备文件
    <ul>
      <li>README.md</li>
      <li>images/</li>
    </ul>
  </li>
  <li>编写内容
    <ul>
      <li>标题与段落</li>
      <li>图片与链接</li>
    </ul>
  </li>
  <li>检查显示效果</li>
</ol>
</div>

### 分隔线

单独一行中使用至少三个 `*`、`-` 或 `_`，可以插入水平分隔线，对应 HTML 的 `<hr>`：

```text
***

* * *

_  __  _  __

----------------
```

通常用的是单独一行的 `---`，并在其上下留空行。这里的空行很重要：因为 `---` 直接跟在普通文字下面，可能会触发前述 Setext 二级标题语法。

---

### 代码块：缩进与围栏

代码块用于保留原样的文字和缩进，转换为 HTML 时通常对应 `<pre><code>...</code></pre>`。CommonMark 提供两种主要写法。

第一种是缩进代码块，在普通段落后留一个空行，将代码整体缩进四个空格：

```text
下面是一段 Python 程序：

    print("hello world")
    # another line

这里继续写正文。
```

第二种是“围栏式代码块”（fenced code block）：在首尾放置至少三个反引号 ` ``` ` 或波浪线 `~~~`。起始标记后还可以写语言名称，供支持语法高亮的工具识别：

````markdown
```python
print("hello world")
```

```c
#include <stdio.h>

int main() {
    printf("hello world\n");
    return 0;
}
```
````

### 行内文字格式与转义

除了标题、段落和列表等结构，Markdown 还支持对一段文字中的部分内容设置格式，例如加粗、斜体、行内代码和删除线。

**加粗与斜体**

在 Markdown 中，可以使用星号 `*` 或下划线 `_` 来强调文字。将文字包围在一对星号或下划线之间，会显示为斜体；使用两对则会显示为粗体；使用三对可以同时得到粗体和斜体。

```
*斜体*  _也是斜体_

**粗体**  __也是粗体__

***粗斜体***  ___也是粗斜体___
```

上述三行的显示效果分别为：
<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p><em>斜体</em>　<em>也是斜体</em></p>
<p><strong>粗体</strong>　<strong>也是粗体</strong></p>
<p><em><strong>粗斜体</strong></em>　<em><strong>也是粗斜体</strong></em></p>
</div>


**行内代码**

介绍命令、文件名或程序中的变量时，可以使用行内代码格式。只需在文字两侧各添加一个反引号 `` ` ``：

```
使用 `git status` 查看仓库状态。

将文件保存为 `README.md`。
```

显示效果为：

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p>使用 <code>git status</code> 查看仓库状态。</p>
<p>将文件保存为 <code>README.md</code>。</p>
</div>


**删除线**

如果需要给文字添加删除线，可以在两侧分别使用两个波浪号 `~~`：

```
~~这段文字已被删除~~
```

显示效果为：

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p><del>这段文字已被删除</del></p>
</div>


**转义字符**

前面介绍的星号、下划线和井号等符号，都可能被 Markdown 解析器识别为特殊标记。那么，如果我们希望直接显示这些符号，该怎么办？

Markdown 提供了反斜杠 `\` 作为转义字符。将它放在具有特殊含义的标点符号前面，就可以让该符号按照普通文字显示。例如：

```
\*这段文字两侧会显示星号\*

\# 这里的井号是普通文字
```

显示效果为：

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p>*这段文字两侧会显示星号*</p>
<p># 这里的井号是普通文字</p>
</div>

同样，如果需要显示反斜杠本身，可以输入 `\\`。

### 图片与资源路径

Markdown 文件只记录图片的路径，不包含图片文件本身。插入图片前，需要先把图片放在本地或网络上，再用相应路径引用：

```markdown
![浙江大学 CC98](graph/cc98.png)

![](graph/yingtao.webp)
```

图片就会直接显示出来：

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p><img src="graph/cc98.png"></p>

<p><img src="graph/yingtao.webp"></p>

</div>

这里的 `graph/cc98.png` 是相对路径。本页位于 `docs/markdown/index.md`，图片位于相邻的 `docs/markdown/graph/cc98.png`。

Markdown 的普通图片语法没有统一的宽度、高度控制方式。如果想要控制图片，只能手写 HTML，使用 `<img>` 元素并设置样式：

```html
<img src="graph/cc98.png" alt="示例图"
     style="display: block; width: 60%; margin: 0 auto;">
```


!!! note
    Markdown 源文件保存的是图片路径。 如果要将 `.md` 文件交给其他人，使用了相对路径的图片也需要一同提供，否则对面就看不到图片啦~~

### 超链接

超链接使用 `[显示文字](链接地址)` 的形式：

```markdown
Markdown 的语法请见[CommonMark 规范](https://spec.commonmark.org/) ！
```

样式如下：

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p>Markdown 的语法请见<a href=https://spec.commonmark.org/>CommonMark 规范</a>！</p>
</div>

如果希望链接地址本身就是显示文字，可以直接在 URL 两端添加尖括号：

```markdown
<https://spec.commonmark.org/>
```


### 内联 HTML

鉴于我们想要的某些功能或许是 Markdown 本身没有的，这时，我们可以直接在 Markdown 源文件中插入 HTML。比如，在普通段落中插入 `<u>` 实现下划线，或用 `<img>` 控制图片宽度、或者使用 `<div align="center">` 将一段文字居中对齐，都属于这种用法。

```html
<p>这是一段 HTML 文本。</p>

<div align="center">
  <strong>居中显示的文字</strong>
</div>
```



## 表格、脚注、任务、公式与图表

Markdown 中的表格、脚注、任务列表等属于扩展语法，但目前大多数平台都是支持这些的。

### 表格

表格用英文竖线 `|` 分隔单元格。第一行是表头，第二行通过连字符和冒号指定每列的对齐方式：

```markdown
| 项目 | 状态 | 分数 |
| :--- | :---: | ---: |
| 文档 | 完成 | 95 |
| 测试 | 进行中 | 80 |
```

显示效果如下：

| 项目 | 状态 | 分数 |
| :--- | :---: | ---: |
| 文档 | 完成 | 95 |
| 测试 | 进行中 | 80 |

`---` 表示默认对齐，`:---` 表示左对齐，`:---:` 表示居中对齐，`---:` 表示右对齐。

这种写法适合结构简单的表格。如果需要合并单元格这种比较复杂的操作，就只能手写 HTML `<table>` 了；大家可以用 [Tables Generator](https://www.tablesgenerator.com/) 这个工具，它提供表格的可视化编辑，并能生成 Markdown、HTML 等格式的表格代码。

### 脚注

脚注用于将补充解释、出处等内容放在正文之外。常见写法是用 `[^标识符]` 插入引用，再以 `[^标识符]: 内容` 定义脚注：

```markdown
[^note]: note content

footnote[^1] and note[^note]

[^1]: footnote content
```

脚注标识符用于建立正文与定义之间的对应关系，可以使用数字或单词。最终显示的序号根据正文中首次出现的顺序生成，与标识符本身的文字无关。定义可以写在正文附近，也可以集中放在文末。

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/footnote.png" alt="脚注在页面上的显示效果" style="max-width: 100%;"></p>

<p style="text-align: center;"><small>Credit: <a href="https://github.com/TonyCrane">TonyCrane</a></small></p>

### 任务列表

任务列表在普通列表项开头添加方括号，`[ ]` 表示未完成，`[x]` 表示完成：

```markdown
- [ ] task 1 - TODO
- [x] task 2 - DONE
- [ ] task 3 - TODO
    - [ ] task 3.1 - TODO
    - [x] task 3.2 - DONE
- comment
```

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/tasklist.png" alt="任务列表及其复选框效果" style="max-width: 100%;"></p>

<p style="text-align: center;"><small>Credit: <a href="https://github.com/TonyCrane">TonyCrane</a></small></p>

任务列表能够与普通列表及嵌套列表混合使用。在 Github 里，任务列表往往用于在 README、Issue 或 Pull Request 中维护待办事项。

### 数学公式：LaTeX、MathJax 与 KaTeX

我们在技术写作时经常遇到需要数学公式的情况。Markdown 的基础语法没有定义数学排版规则，但很多渲染器会借助额外的工具显示公式。网页中常见的两个渲染库是 [MathJax](https://www.mathjax.org/) 和 [KaTeX](https://katex.org/)，它们支持用 $\LaTeX$ 数学语法描述公式。所谓 $\LaTeX$ 是一个强大的排版系统，特别适用于包含复杂数学公式的文档。


<p style="text-align: center;"><img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/math.png" alt="数学公式在 Markdown 环境中的显示示例" style="max-width: 100%;"></p>

<p style="text-align: center;"><small>Credit: <a href="https://github.com/TonyCrane">TonyCrane</a></small></p>

如上图所示，这一过程可以理解为两个环节：Markdown 解析器负责文档的标题与段落等结构，公式渲染器负责识别并显示数学表达式。

在 Markdown 中最常见的输入公式的方式，是用单个美元符号 `$` 包裹行内公式，用两个美元符号 `$$` 包裹独立成行的公式：

````markdown
对于实数 $a,b$，有 $a^2+b^2\ge 2ab$。

$$
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}.
$$
````

<div style="border: 1px solid #ddd; border-radius: 6px; padding: 20px 24px; margin: 16px 0;">
<p>对于实数 <span class="arithmatex">\(a,b\)</span>，有 <span class="arithmatex">\(a^2+b^2\ge 2ab\)</span>。</p>
<div class="arithmatex">\[
\sum_{k=1}^{n} k = \frac{n(n+1)}{2}.
\]</div>
</div>

$\LaTeX$ 数学公式的基本语法结构有：

+ *命令*：以反斜杠 `\` 开头，如 \alpha、\sum
+ *参数*：部分命令后面可以增加参数，必选参数用花括号 `{}` 包围、可选参数用 `[]` 包围，如
    - `\frac{a}{b}` 代表向 `\frac` 命令（代表分式）传入两个参数：字母 `a` 和字母 `b`， 渲染结果为 $\frac{a}{b}$。
    - `\sqrt{5}` → $\sqrt{5}$；`\sqrt[3]{5}` → $\sqrt[3]{5}$。
+ *环境*：用 `\begin{环境名}` 开始、`\end{环境名}` 结束，中间的内容整体套用某种规则。例如 `aligned` 环境，它的作用是：罗列多行公式（用双反斜杠 `\\` 换行）、并对每行公式按照 `&` 符号的位置进行对齐。如下例：
  ```
  \begin{aligned}
    P(|X|\ge \epsilon) & =\int_{|x|\ge\epsilon}\mathrm{d}F(x)\\
        &=\frac{1+\epsilon}{\epsilon}\int_{|x|\ge\epsilon}\frac{\epsilon}{1+\epsilon}\mathrm{d}F(x)\\
        &\le\frac{1+\epsilon}{\epsilon}\int_{|x|\ge\epsilon}\frac{|x|}{1+|x|}\mathrm{d}F(x)\\
        &\le\frac{1+\epsilon}{\epsilon}\int_{\mathbb R}\frac{|x|}{1+|x|}\mathrm{d}F(x)\\
        &=\frac{1+\epsilon}{\epsilon}\mathbb{E}\left[\frac{|X|}{1+|X|}\right]
  \end{aligned}
  ```

$$
\begin{aligned}
  P(|X|\ge \epsilon) & =\int_{|x|\ge\epsilon}\mathrm{d}F(x)\\
      &=\frac{1+\epsilon}{\epsilon}\int_{|x|\ge\epsilon}\frac{\epsilon}{1+\epsilon}\mathrm{d}F(x)\\
      &\leq\frac{1+\epsilon}{\epsilon}\int_{|x|\ge\epsilon}\frac{|x|}{1+|x|}\mathrm{d}F(x)\\
      &\leq\frac{1+\epsilon}{\epsilon}\int_{\mathbb R}\frac{|x|}{1+|x|}\mathrm{d}F(x)\\
      &=\frac{1+\epsilon}{\epsilon}\mathbb{E}\left[\frac{|X|}{1+|X|}\right]
\end{aligned}
$$


如下是常见的一些 $\LaTeX$ 公式的例子，

| 类型   | 显示效果                                        | LaTeX 代码                               | 类型   | 显示效果                                               | LaTeX 代码                                     |
| ---- | ------------------------------------------- | -------------------------------------- | ---- | -------------------------------------------------- | -------------------------------------------- |
| 上标   | $x^2$                                   | `x^2`                                  | 下标   | $a_n$                                          | `a_n`                                        |
| 分数   | $\displaystyle\frac{a}{b}$                           | `\frac{a}{b}`                          | 根式   | $\sqrt[n]{x}$                                  | `\sqrt[n]{x}`                                |
| 求和   | $\displaystyle\sum_{i=1}^n i$                       | `\sum_{i=1}^n i`                       | 求积   | $\displaystyle\prod_{i=1}^n a_i$                           | `\prod_{i=1}^n a_i`                          |
| 极限   | $\displaystyle\lim_{x\to 0}f(x)$                    | `\lim_{x\to 0}f(x)`                    | 无穷大  | $\infty$                                       | `\infty`                                     |
| 导数   | $\displaystyle\frac{\mathrm{d}y}{\mathrm{d}x}$                         | `\frac{\mathrm{d}y}{\mathrm{d}x}`                        | 偏导数  | $\displaystyle\frac{\partial f}{\partial x}$                | `\frac{\partial f}{\partial x}`              |
| 不定积分 | $\displaystyle\int f(x)\mathrm{d}x$                        | `\int f(x)\mathrm{d}x`                        | 定积分  | $\displaystyle\int_a^b f(x)\mathrm{d}x$                           | `\int_a^b f(x)\mathrm{d}x`                          |
| 二重积分 | $\displaystyle\iint_D f(x,y)\mathrm{d}x\mathrm{d}y$              | `\iint_D f(x,y)\mathrm{d}x\mathrm{d}y`               | 围道积分 | $\displaystyle\oint_C f(z)\mathrm{d}z$                            | `\oint_C f(z)\mathrm{d}z`                           |
| 希腊字母 | $\alpha,\beta,\gamma,\theta$            | `\alpha,\beta,\gamma,\theta`           | 数学字体 | $\mathbb{R},\mathcal{F}$                       | `\mathbb{R},\mathcal{F}`                     |
| 向量   | $\boldsymbol{x}$                        | `\boldsymbol{x}`                       | 梯度   | $\nabla f(x)$                                  | `\nabla f(x)`                                |
| 绝对值  | $\lvert x\rvert$                        | `\lvert x\rvert`  或 <code>&#124;x&#124;</code>                     | 范数   | $\lVert x\rVert_2$                             | `\lVert x\rVert_2`   或 <code>\&#124;x\&#124;_2</code>                         |
| 内积   | $\langle x,y\rangle$                    | `\langle x,y\rangle`                   | 集合关系 | $A\subset B$                                 | `A\subset B`                               |
| 组合数  | $\displaystyle\binom{n}{k}$      | `\binom{n}{k}`  或 `n \choose k`               | 不等式  | $a\leq b$                                      | `a\leq b`                                    |
| 矩阵   | $\begin{pmatrix}a&b\\c&d\end{pmatrix}$ | `\begin{pmatrix}a&b\\c&d\end{pmatrix}` | 分段函数 | $\begin{cases}x,&x\geq0\\-x,&x<0\end{cases}$ | `\begin{cases}x,&x\geq0\\-x,&x<0\end{cases}` |

更多请参考：

+ [MathJax basic tutorial and quick reference](https://math.meta.stackexchange.com/questions/5020/mathjax-basic-tutorial-and-quick-reference) ；中文版本：[Markdown 数学公式指导手册](https://freeopen.github.io/blog/mathjax/)。
+ [在线latex公式编辑器](https://www.latexlive.com/)



### Mermaid：用文字描述图表

[Mermaid](https://mermaid.js.org/) 可以用简短文本生成多种图表，包括：

+ 流程图（Flowcharts）：用于表示流程或过程中的步骤。
+ 序列图（Sequence Diagrams）：用于表示对象之间的交互。
+ 甘特图（Gantt Charts）：用于项目管理和时间规划。
+ 类图（Class Diagrams）：用于表示类及其关系。
+ 状态图（State Diagrams）：用于描述系统状态及其转换。
+ 饼图（Pie Charts）：用于展示数据的比例关系。
+ 实体关系图（Entity Relationship Diagrams, ERDs）：用于表示数据库的实体及其关系。

详见 Mermaid 的[官方文档](https://mermaid.js.org/intro/)。渲染器从代码块中读取 Mermaid 的语法，再生成图形。

<p style="text-align: center;"><img src="https://raw.githubusercontent.com/TonyCrane/PracticalSkillsTutorial/master/slides/src/lec3/mermaid.png" alt="Mermaid 图表的显示示例" style="max-width: 100%;"></p>

<p style="text-align: center;"><small>Credit: <a href="https://github.com/TonyCrane">TonyCrane</a></small></p>

一个简单的例子如下：

````markdown
```mermaid
graph TD
    A[开始] --> B{判断}
    B --> C[是]
    B --> D[否]
    C --> E[结束]
    D --> E
```
````

其中，`graph TD` 指定从上到下的流程图布局，后续每行描述节点与连接关系。上面的代码会显示为：

```mermaid
graph TD
    A[开始] --> B{判断}
    B --> C[是]
    B --> D[否]
    C --> E[结束]
    D --> E
```

 <a id="md_tools"></a>

## 选择编辑器与解析工具

Markdown 文件以纯文本形式保存，需要经过解析才能显示出相应的排版效果。下面介绍几种常用的 Markdown 编辑器和解析工具。


首先，如果你已经在使用 Visual Studio Code 编写代码，那么可以直接用 VSC 来编辑和预览 Markdown 文件，不需要安装任何扩展插件。在 VSC 打开 Markdown 时，我们可以同时显示源文件与预览页面；编辑某处内容时，预览随之更新，并能同步定位相应位置。这都是非常方便的。此外，VS Code 内置的 Markdown 功能包括语法高亮、标题大纲、链接与图片路径补全，以及编辑器和预览窗口之间的滚动同步。详见：[Markdown and Visual Studio Code](https://code.visualstudio.com/docs/languages/markdown)。

<div align="center">
<video src="https://code.visualstudio.com/assets/docs/languages/Markdown/preview-scroll-sync.mp4" title="Video showing Markdown Preview editor selection scroll sync." autoplay="" loop="" controls="" muted="" data-dm-vid="dc5df469-918b-4028-95a7-815ee285e6e4"></video>
</div>

同时，我们十分推荐在 VSC 中安装 [Markdown Preview Enhanced（MPE）](https://marketplace.visualstudio.com/items?itemName=shd101wyy.markdown-preview-enhanced) 插件。MPE 的功能还包括数学公式、Mermaid、WaveDrom、流程图等图表支持，以及目录（TOC）和提示框（admonition）等功能，还支持 CriticMarkup 与代码块执行（Code Chunk）等扩展。它能够导出 HTML、PDF、PNG 等格式，还支持自定义 CSS 主题与 Markdown 解析器扩展。该插件的说明和配置详见[官方文档](https://shd101wyy.github.io/markdown-preview-enhanced/#/)。

<p style="text-align: center;"><img src="https://user-images.githubusercontent.com/1908863/28495106-30b3b15e-6f09-11e7-8eb6-ca4ca001ab15.png" alt="MPE 示意图" style="max-width: 100%;"></p>

下面是一些其它的解析器：

+ [markdown-it](https://github.com/markdown-it/markdown-it) 是基于 JavaScript 的 Markdown 解析器，能够按照 CommonMark 的规则处理 Markdown，并支持插件扩展。[markdown-it-py](https://github.com/executablebooks/markdown-it-py) 是 Python 实现，带有命令行使用方式。对 HTML 有一定了解时，直接对照源码与输出的 HTML，有助于理解标题、列表和段落究竟转换成了什么。
+ [Python-Markdown](https://github.com/Python-Markdown/markdown/) 是另一种 Python 解析器，拥有大量扩展，MkDocs 就使用它来处理文档内容。
+ [Pandoc](https://pandoc.org/) 面向文档格式转换。它能在 Markdown、HTML、LaTeX、DOCX 等多种格式之间进行转换，并提供自己的 Markdown 语法规范。


最后，如果我们希望在写作时直接看到接近最终页面的效果，也可以使用“所见即所得”式的 Markdown 编辑器。

+ [Mark Text](https://github.com/marktext/marktext) 是开源的 Markdown 编辑器，提供较直观的编辑界面。
+ [Obsidian](https://obsidian.md/) 是以笔记组织与知识管理为重点的软件，也支持 Markdown 编写和预览。
+ [Typora](https://typora.io/) 是另一款使用广泛的编辑器，当前为闭源付费软件。

## Markdown 的其他实际应用

前面介绍了 Markdown 的语法，以及如何使用编辑器编写和预览文档。实际上，Markdown 还可以用于制作个人博客、技术文档网站、在线书籍，甚至演示文稿。

以技术笔记为例，我们可以将不同主题的笔记分别保存为 `git.md`、`python.md`、`linux.md` 等文件，再使用专门的工具将它们组织成一个网站。这些工具能够自动生成网页、添加导航栏和搜索功能，并为所有页面应用统一的排版样式。这样一来，编写网站内容时仍然只需要编辑 Markdown 文件，网页的生成与排版则交给工具完成。

!!! tip
    很多学长学姐的个人笔记网站都是用这种技术实现的。
    Isshiki修前辈曾经汇总过 ZJU-CS 由个人维护的个人笔记网站/博客网站： 见<https://isshikihugh.github.io/zju-cs-asio/>。

下面介绍几种常用的工具，以及如何使用它们将 Markdown 文档发布为不同形式的内容。

### MkDocs：搭建文档网站

[MkDocs](https://www.mkdocs.org/) 是一个基于 Python 的静态网站生成工具，可以将多个 Markdown 文件组织成具有目录、导航和搜索功能的网站。个人知识库、项目文档和技术笔记都可以使用 MkDocs 搭建。

例如，我们希望建立一个网站，用来整理自己学习 Git、Python 和 Markdown 时写下的笔记。首先需要安装 Python，然后在终端中执行：

```
python -m pip install mkdocs
mkdocs new my-notes
cd my-notes
mkdocs serve  -a 127.0.0.1:8001
```

这里，`mkdocs new my-notes` 会创建一个名为 `my-notes` 的项目目录。进入目录后，执行 `mkdocs serve -a 127.0.0.1:8001 `，MkDocs 就会启动本地预览服务，我们可以通过浏览器访问 `http://127.0.0.1:8001/` 查看网站。

此外，MkDocs 还会监测文件的变化。修改 Markdown 文件并保存后，网页就会自动更新，因此可以一边写作，一边在浏览器中查看效果。

我们举一个简单的例子，新建项目的目录结构如下：

```
my-notes/
├── docs/
│   └── index.md
└── mkdocs.yml
```

其中，`docs/` 用来存放网站的 Markdown 文件，`index.md` 是网站的首页；`mkdocs.yml` 是网站的配置文件，用来设置网站名称、页面导航和主题等信息。

假设我们在 `docs/` 中继续添加 `git.md` 和 `markdown.md` 两篇笔记，目录就会变成：

```
my-notes/
├── docs/
│   ├── index.md
│   ├── git.md
│   └── markdown.md
└── mkdocs.yml
```

接下来，打开 `mkdocs.yml`，写入以下内容：

```
site_name: 我的技术笔记

nav:
  - 首页: index.md
  - Git: git.md
  - Markdown: markdown.md
```

这里的 `site_name` 指定网站名称，`nav` 则指定导航栏中各个页面的名称和顺序。保存配置文件后，刷新浏览器，就可以看到包含“首页”“Git”“Markdown”三个入口的网站。

**修改网站主题**

MkDocs 支持通过主题改变整个网站的外观。其中，[Material for MkDocs](https://squidfunk.github.io/mkdocs-material/) 是一个功能丰富的主题，提供侧边栏导航、全文搜索、代码高亮、深色模式等功能。

可以通过 pip 安装：

```
python -m pip install mkdocs-material
```

然后在 `mkdocs.yml` 中添加：

```
theme:
  name: material
  language: zh
```

重新运行 `mkdocs serve` 后，网站就会使用 Material 主题。导航栏的位置、页面宽度、配色和代码块样式等，都可以继续通过配置文件调整。

MkDocs 使用 Python-Markdown 解析 Markdown 文件，还可以在 `mkdocs.yml` 中通过 `markdown_extensions` 启用额外的语法功能。例如：

```
markdown_extensions:
  - tables
  - footnotes
  - admonition
  - pymdownx.superfences
```

这里分别启用了表格、脚注、提示框和增强型代码块等功能。本文开头使用的 `!!! note` 提示框，就可以通过 `admonition` 扩展实现。Material 还支持数学公式、Mermaid 图表等内容，具体配置可以参考其[官方文档](https://squidfunk.github.io/mkdocs-material/).

**生成并发布网站**

网站编辑完成后，可以执行：

```
mkdocs build
```

MkDocs 会将 `docs/` 中的 Markdown 文件转换为 HTML，并将生成的页面、CSS、JavaScript 和其他资源保存到 `site/` 目录。这个目录中的文件可以直接部署到支持静态网站托管的平台上。

如果使用 GitHub 管理网站源码，还可以通过 GitHub Pages 发布。例如我们在 [GitHub 的自动化与网页发布功能](../git/github.md#github_pages) 就曾简单提到过。将 MkDocs 项目提交并推送到 GitHub 仓库后，在项目目录中执行：

```
mkdocs gh-deploy
```

MkDocs 会构建网站，并将生成的文件推送到仓库的 `gh-pages` 分支。完成 GitHub Pages 的相应设置后，就可以通过公开网址访问自己的文档网站。

进一步的使用方法可以参考 [MkDocs 官方文档](https://www.mkdocs.org/)和 [Material for MkDocs 文档](https://squidfunk.github.io/mkdocs-material/)。

除了 MkDocs，[Docsify](https://docsify.js.org/#/) 也可以用于搭建文档网站。Docsify 通过浏览器中的 JavaScript 加载和解析 Markdown 文件，支持导航栏、侧边栏和主题等功能。它可以直接使用 Markdown 文件组织文档内容，适合制作轻量的文档网站。

### Hexo：用 Markdown 编写个人博客

如果希望建立一个长期更新的个人博客，可以使用 [Hexo](https://hexo.io/zh-cn/)。

Hexo 是一个基于 Node.js 的静态博客生成工具。它提供了文章管理、分类、标签、主题和插件等功能，可以将 Markdown 文章生成为具有完整排版和导航的网站。例如，[TonyCrane 的博客](https://blog.tonycrane.cc/) 就是一个使用 Hexo 搭建的个人网站。

安装 Node.js 和 npm 后，可以在终端中执行：

```
npm install -g hexo-cli
hexo init blog
cd blog
npm install
hexo s
```

第一条命令安装 Hexo 的命令行工具。`hexo init blog` 创建一个名为 `blog` 的博客项目，随后使用 `npm install` 安装项目依赖，最后通过 `hexo s` 启动本地预览服务。默认情况下，可以在浏览器中访问 `http://localhost:4000/` 查看博客。

创建完成后，项目目录中会包含以下文件和文件夹：

```
blog/
├── _config.yml
├── package.json
├── scaffolds/
├── source/
│   └── _posts/
└── themes/
```

其中，`_config.yml` 保存网站的基本配置，`themes/` 用来存放主题，`source/_posts/` 则是存放博客文章的地方。

**编写博客文章**

Hexo 中的文章以 Markdown 文件保存。可以直接在 `source/_posts/` 目录下创建文件，也可以使用如下命令：

```
hexo new "我的第一篇博客"
```

Hexo 会根据文章模板创建相应的 Markdown 文件。

一篇文章可以写成下面这样：

```
---
title: 我的第一篇博客
date: 2026-12-08
tags:
  - Markdown
  - 学习笔记
categories:
  - 技术
---

# 我的第一篇博客

今天开始使用 Markdown 整理学习笔记。

## 学习内容

- Markdown 基础语法
- Git 与 GitHub
- Python 编程
```

文件开头由 `---` 包围的部分称为 YAML Front Matter，用于记录文章的标题、日期、标签和分类等信息。其后的内容按照普通 Markdown 语法编写。

Hexo 会读取这些信息，生成文章页面，并根据标签和分类组织文章。更换主题后，博客的首页布局、文章列表、字体和配色也会随之变化，而文章本身仍然保存在 Markdown 文件中。

**生成和部署博客**

在本地写完文章后，可以执行：

```
hexo g
```

Hexo 会生成静态网站文件，默认保存在 `public/` 目录中。配置好相应的部署插件和目标后，可以执行：

```
hexo d
```

将网站发布到指定平台。Hexo 支持将博客部署到 GitHub Pages 等静态网站托管服务，也可以通过其他部署工具发布到自己的服务器。


另一个常用的博客生成工具是 [Hugo](https://gohugo.io/)。Hugo 同样支持用 Markdown 编写文章，并提供主题、文章分类和网站构建等功能。

### 使用 Markdown 制作演示文稿

Markdown 还可以用来制作演示文稿。这里需要借助 [reveal.js](https://revealjs.com/)，这一技术能做到在浏览器中展示具有页面切换、动画、代码高亮和演示者视图的幻灯片。接下来，我们用前面介绍过的  VSC 插件 Markdown Preview Enhanced（MPE），MPE 里面内置了使用  reveal.js 来渲染演示文稿的功能。我们只需要用 `<!-- slide -->`  分隔不同的幻灯片，其余的写法和前面的 Markdown 一样：

<div align="center">
  <img src="https://user-images.githubusercontent.com/1908863/28202176-caf103c4-6839-11e7-8776-942679f3698b.gif" alt="MPE制作演示文稿">
  <br>
</div>

如果需要幻灯片竖直翻页，则用 `<!-- slide vertical=true -->`。++esc++ 键可以直接预览全部的页面。

在 `.md` 文件的最前面，可以用 `presentation` 来进行配置，例如，如果要设置长宽，就可以写：

```markdown
---
presentation:
  width: 800
  height: 600
---

<!-- slide -->

Your slides goes here...
```

具体请见 [MPE - Presentation Writer](https://shd101wyy.github.io/markdown-preview-enhanced/#/presentation)。

另两个工具是
[reveal-md](https://github.com/webpro/reveal-md) 和 [Slidev](https://cn.sli.dev/guide/) ，同样基于 Markdown 制作演示文稿， 提供丰富的主题、代码高亮、动画和交互功能。


### 在线书籍与其他文档工具

如果需要将大量 Markdown 文件组织成一本结构完整的书籍，还可以使用专门的文档构建工具。

[mdBook](https://rust-lang.github.io/mdBook/) 就是其中一个例子。它可以把多个 Markdown 文件组织成带有章节目录、前后翻页和全文搜索功能的在线书籍。mdBook 使用 `SUMMARY.md` 文件描述书籍的章节结构，例如：

```
# Summary

- [前言](README.md)
- [第一章：基础知识](chapter1.md)
- [第二章：进阶内容](chapter2.md)
```

mdBook 会根据这些条目生成目录，并将相应的 Markdown 文件转换为书籍中的页面。Rust 社区的部分技术文档也采用这种方式编写。

此外还有两个工具：

+ [d2lbook](https://book.d2l.ai/) ：可以用于构建包含代码、公式和交互式内容的技术书籍，与《[动手学深度学习](https://d2l.ai/)》这本书的文档生态有关。

+ [Sphinx](https://www.sphinx-doc.org/en/master/)，广泛应用于 Python 项目的文档编写，可以通过 [MyST](https://myst-parser.readthedocs.io/en/v0.15.1/index.html) 等扩展支持 Markdown。



## 参考资料和进一步阅读

- [Markdown Tutorial - Introduction](https://commonmark.org/help/tutorial/)
- [中文 MARKDOWN 学习与写作指南](https://markdown.com.cn/)
- [Markdown 教程 | 菜鸟教程](https://www.runoob.com/markdown/md-tutorial.html)
- [Basic writing and formatting syntax - GitHub Docs](https://docs.github.com/en/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax)
- Vader_ZH 前辈在 CC98 上的教程：
    - 【学习天地】Markdown使用指南——面向小白的markdown学习指引 <https://www.cc98.org/topic/6091084> 复制本链接到浏览器或者打开【CC98】微信小程序查看~
    - 【学习天地】VSCode+MPE：远比LaTeX容易上手的排版工具——一份面向小白的Markdown排版教程 <https://www.cc98.org/topic/6090584> 复制本链接到浏览器或者打开【CC98】微信小程序查看~
- TonyCrane 的文档：
    - [常见错误用法集锦](https://hypotensor.tonycrane.cc/ta/markdown/syntax/)
    - [其他编写建议](https://hypotensor.tonycrane.cc/ta/markdown/suggestions/)
