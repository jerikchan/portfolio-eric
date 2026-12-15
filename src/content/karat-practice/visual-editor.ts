import type { KaratProject } from '@/lib/karat-practice';

export const visualEditor = {
  slug: "faisco-visual-editor-engine",
  sources: [
    "src/resources/resume-projects.ts",
    "src/components/faisco-case-study.tsx"
  ],
  questions: [
    {
      id: "overview",
      topics: [
        "overview"
      ],
      question: "What was the Faisco visual editor engine, and who used it?",
      explanationZh: "用一句话描述引擎，再区分接入引擎的产品团队与使用编辑器的人。",
      quickAnswer: "It was a reusable engine for building visual page editors across Faisco products. A shared language described the page structure and settings. The editor generated controls for changing component properties, and the renderer used the page description to produce the page.",
      fullAnswer: "At Faisco, I contributed to an engine for building visual editors across products. It gave a host product a way to describe a page, let users configure its components, and render the result. The shared DSL represented the page structure and component settings. JSON Schema drove the property forms users edited. ComponentEntry registered modules, exposed metadata to the host, and supported on-demand loading. The renderer consumed the page description and produced the page. The engine supported Vue and uni-app implementations. The common pieces gave teams a starting point when they needed page composition and rendering inside their own product.",
      talkingPoints: [
        "Reusable editing and rendering",
        "Host products",
        "Vue and uni-app"
      ],
      followUps: [
        "Which products used it?",
        "What was the smallest unit you could add to a page?"
      ],
      vocabulary: [
        {
          term: "host product",
          meaningZh: "集成引擎的业务产品"
        },
        {
          term: "page composition",
          meaningZh: "组合模块搭建页面"
        }
      ],
      needsConfirmation: [
        "确认可公开点名的接入产品和实际使用者。"
      ]
    },
    {
      id: "role",
      topics: [
        "responsibilities"
      ],
      question: "Which parts of the editor engine did you personally contribute to?",
      explanationZh: "先说参与范围，再区分个人工作与团队完整交付。",
      quickAnswer: "I contributed to the reusable editor engine. My work involved using the DSL to describe pages, JSON Schema for property forms, and ComponentEntry to register modules. Those pieces connected the way a page was described with the options people could edit.",
      fullAnswer: "I contributed to work that made the editor reusable across products. I used the shared DSL to describe page components and their settings so the renderer could consume them. I also worked with JSON Schema to generate the forms people used to configure those components. ComponentEntry was the registration mechanism for modules that could be loaded on demand. It also exposed module metadata to the host page. I describe my role in terms of those contributions. The complete renderer and the Vue and uni-app implementations describe the project as a whole. For a code-level example, I would pick one module and explain my part in its registration and configuration.",
      talkingPoints: [
        "Describe page configuration",
        "Generate property forms",
        "Register modules"
      ],
      followUps: [
        "Can you walk me through one component you worked on?",
        "How was ownership split across the team?"
      ],
      vocabulary: [
        {
          term: "property form",
          meaningZh: "属性配置表单"
        },
        {
          term: "module registration",
          meaningZh: "模块注册"
        }
      ],
      needsConfirmation: [
        "确认一个能详细展开的模块及个人代码和评审边界。"
      ]
    },
    {
      id: "challenge",
      topics: [
        "challenges"
      ],
      question: "What made a visual editor for multiple products technically challenging?",
      explanationZh: "从跨产品可复用的约束讲起，解释三类职责如何协作。",
      quickAnswer: "The challenge was giving different products a shared editor model. We needed a way to describe a page, expose the fields people could edit, and render the result. The engine gave those jobs separate interfaces with clear inputs.",
      fullAnswer: "The main challenge was making the editor reusable across products. A visual editor has to know what components are on a page, which settings a user can change, and how to render the output. We used a shared DSL for the page description, JSON Schema for the property forms, and a renderer for the result. ComponentEntry exposed module metadata to the host and supported on-demand loading. The engine also supported Vue and uni-app implementations. One concern I would check in a design like this is whether a property has the same meaning in the editor and the renderer, especially when two runtimes are involved.",
      talkingPoints: [
        "Cross-product model",
        "Clear inputs at each layer",
        "Property meaning across runtimes"
      ],
      followUps: [
        "What would you validate before publishing a page?",
        "How would you handle a property that one runtime does not support?"
      ],
      vocabulary: [
        {
          term: "contract",
          meaningZh: "输入输出的约定"
        },
        {
          term: "runtime",
          meaningZh: "运行时环境"
        }
      ],
      needsConfirmation: [
        "确认实际遇到的不一致案例、发现过程和验证方式。"
      ],
      star: {
        situation: "Multiple products needed visual page editing.",
        task: "Make page description, editing, and rendering reusable.",
        action: "Use a DSL, schema-driven forms, module metadata, and a renderer.",
        result: "The engine supported Vue and uni-app implementations."
      }
    },
    {
      id: "solution",
      topics: [
        "problem-solving"
      ],
      question: "How did the engine connect page configuration to what people saw?",
      explanationZh: "按配置、属性编辑和渲染的顺序讲数据流，假设例子要明确。",
      quickAnswer: "The DSL described components and settings. JSON Schema defined which property controls the editor could generate. ComponentEntry handled module registration and metadata. When it was time to display the page, the renderer took the page description and produced the output.",
      fullAnswer: "I would start with the shared DSL. It represented the components on the page and their settings. On the editing side, we used JSON Schema to generate the property controls. Take a hypothetical text field. The property form is where the user enters the text, and the component configuration is where I would look for that value. ComponentEntry registered modules and gave the host their metadata. On the output side, the renderer read the page description and produced the page. For a code-level walkthrough, I would open a real saved page and trace the same property through editing and rendering.",
      talkingPoints: [
        "DSL describes the page",
        "Schema generates controls",
        "Trace one property to rendered output"
      ],
      followUps: [
        "Where was the edited value stored?",
        "How would you debug a property that appeared in the editor but did not render?"
      ],
      vocabulary: [
        {
          term: "data flow",
          meaningZh: "数据流"
        },
        {
          term: "trace a property",
          meaningZh: "追踪某个属性"
        }
      ],
      needsConfirmation: [
        "确认可讲的真实组件、字段与实际更新链路。"
      ],
      star: {
        situation: "The editors needed to turn editable configuration into page output.",
        task: "Define how configuration would be described and consumed.",
        action: "Use the DSL for page instances, JSON Schema for editing forms, and a renderer for output.",
        result: "The engine provided shared page composition and rendering."
      }
    },
    {
      id: "decision",
      topics: [
        "decisions"
      ],
      question: "Why did the engine use both a DSL and JSON Schema?",
      explanationZh: "解释页面实例的数据和属性编辑器的字段定义各自回答什么问题。",
      quickAnswer: "The DSL described a particular page. JSON Schema described the fields available for editing on a component. The renderer could read a page description, and the editor could generate a property form from a schema. Each layer had the input it needed.",
      fullAnswer: "I would explain the decision by looking at what each part needed to know. The renderer needed the components on the page and the settings for each one. That lived in the DSL. The editor needed to know what controls to show in a property panel. JSON Schema gave it a description it could use to generate that form. ComponentEntry sat alongside both and provided registration and metadata. The separation meant a saved page could describe one instance, while the field definition described what users could edit on a type of component. That is the technical rationale I can explain from the design.",
      talkingPoints: [
        "Page instance",
        "Field definition",
        "Inputs to editor and renderer"
      ],
      followUps: [
        "Could a hard-coded property panel have worked?",
        "Which parts of a component definition were reusable?"
      ],
      vocabulary: [
        {
          term: "domain-specific language",
          meaningZh: "领域专用语言"
        },
        {
          term: "schema-driven form",
          meaningZh: "由结构声明驱动的表单"
        }
      ],
      needsConfirmation: [
        "确认选型时比较过的方案和最终决策归属。"
      ]
    },
    {
      id: "tradeoff",
      topics: [
        "trade-offs"
      ],
      question: "What do you gain and give up with schema-driven property forms?",
      explanationZh: "讲通用表单与自定义交互的取舍，将扩展建议说成当前推演。",
      quickAnswer: "Schema-driven forms give the editor a common way to describe editable fields. The cost is that the form generator needs to support the controls those fields require. For a specialized interaction, I would first check whether it could work as a reusable field type.",
      fullAnswer: "The editor used JSON Schema to generate property forms. The benefit is a common description for fields, so the editor has a consistent input when the set of components grows. The trade-off is that the generator needs to handle the kinds of fields users actually want to edit. A specialized field might need behavior that the common controls cannot express. If I were extending this design today, I would check whether the pattern appeared across components and could become a shared field type. I would also check how the value gets represented in the page, because the renderer still needs to read it.",
      talkingPoints: [
        "Common field definitions",
        "Specialized interactions",
        "Represent the value in page data"
      ],
      followUps: [
        "When would you add a shared field type?",
        "How would you test a field across Vue and uni-app?"
      ],
      vocabulary: [
        {
          term: "trade-off",
          meaningZh: "取舍"
        },
        {
          term: "form generator",
          meaningZh: "表单生成器"
        }
      ],
      needsConfirmation: [
        "确认项目中实际出现的自定义字段及扩展方式。"
      ]
    },
    {
      id: "outcomes",
      topics: [
        "outcomes"
      ],
      question: "What result can you point to, and how would you measure reuse?",
      explanationZh: "先给可以确认的工程产出，再说明量化复用所需证据。",
      quickAnswer: "The result I can point to is a reusable editor engine with support for Vue and uni-app implementations. To measure reuse, I would count the products that integrated it and compare the effort of adding a similar editing capability across those products.",
      fullAnswer: "The project delivered a shared page-building and rendering engine with Vue and uni-app support. To quantify reuse, I would first find out which host products actually integrated it and which components they shared. Then I would look at the work involved in adding a similar editor capability to two comparable products. The comparison should include the effort of maintaining the shared engine, because that work still needs to happen. I would look for release or project records that support those figures. The result I can describe today is the engine capability and the implementations it was designed to support.",
      talkingPoints: [
        "Editor capability",
        "Count verified integrations",
        "Compare equivalent work"
      ],
      followUps: [
        "What records would support the comparison?",
        "How would you account for maintenance?"
      ],
      vocabulary: [
        {
          term: "baseline",
          meaningZh: "比较基准"
        },
        {
          term: "integration effort",
          meaningZh: "接入工程投入"
        }
      ],
      needsConfirmation: [
        "确认真实接入产品数、共享组件数、交付工时及统计范围。"
      ]
    },
    {
      id: "impact",
      topics: [
        "business-impact"
      ],
      question: "What was the practical value of the engine for Faisco product teams?",
      explanationZh: "分别说明产品团队和最终使用者获得的能力，节省成本需要证据。",
      quickAnswer: "It gave product teams a reusable starting point for visual page building. The engine supplied a common page description, property editing, and rendering. A team could build on those pieces when it needed an editor inside its own product.",
      fullAnswer: "The practical value was that a product team had a starting point for a visual editor. It could use a shared page description, render property controls for the components, and render the resulting page. Module registration also gave the host a way to expose component information and load modules when needed. For users, the capability was visual page composition. For the team, the benefit we would want to verify is how much editor work could be shared across products. I would connect any claim about faster delivery to real integrations and the effort involved in those releases.",
      talkingPoints: [
        "Shared editing capability",
        "Visual page composition",
        "Verify delivery savings separately"
      ],
      followUps: [
        "How would a new product integrate its first module?",
        "How would you establish whether teams shipped faster?"
      ],
      vocabulary: [
        {
          term: "shared capability",
          meaningZh: "可跨团队共用的能力"
        },
        {
          term: "delivery effort",
          meaningZh: "交付投入"
        }
      ],
      needsConfirmation: [
        "确认产品团队反馈和有证据的交付影响。"
      ]
    }
  ]
} satisfies KaratProject;
