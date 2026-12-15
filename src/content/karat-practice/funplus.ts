import type { KaratProject } from '@/lib/karat-practice';

export const funplus = [
  {
    slug: "playable-creative-platform",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/funplus-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did the playable creative platform do, and what did you build?",
        explanationZh: "先解释互动广告素材平台，再讲 React 页面、在线编辑和渠道组织方面的工作。",
        quickAnswer: "I contributed to the frontend of a platform for managing and editing playable ad assets. I built React and Next.js interfaces for online editing and organizing creatives by advertising channel. The platform supported asset-management and delivery workflows across more than ten channels.",
        fullAnswer: "At FunPlus, I worked on the web frontend for a playable creative platform. A playable is an interactive ad, and the platform was where users managed the creative assets and edited them online. I built parts of the web interface in React and Next.js and contributed to organizing assets around the channels they were prepared for. The product supported more than ten channels, including AppLovin, Unity, and Google Ads. The platform work was about the experience of preparing, editing, and managing assets. The Web SDK and the Cocos framework were related layers that dealt with runtime concerns.",
        talkingPoints: [
          "Interactive ad assets",
          "Online editing",
          "Channel-based organization"
        ],
        followUps: [
          "What did an editor user do first?",
          "Where did the frontend connect with the SDK work?"
        ],
        vocabulary: [
          {
            term: "playable ad",
            meaningZh: "可互动体验的广告"
          },
          {
            term: "creative asset",
            meaningZh: "广告创意素材"
          }
        ],
        needsConfirmation: [
          "确认个人负责的编辑器功能及可展示操作链路。"
        ],
      explanationEn: "Introduce the playable ad platform first. Then explain your work on the React pages, online editing, and organizing assets by channel.",
      needsConfirmationEn: [
        "Confirm the editor features you owned and a workflow you can demonstrate."
      ],
      zh: {
        question: "互动广告素材平台有什么用途？你做了哪些工作？",
        quickAnswer: "我参与了一个用于管理和编辑互动广告素材的平台前端。我用 React 和 Next.js 开发在线编辑界面，也按广告渠道组织素材。平台支持十多个渠道的素材管理和交付流程。",
        fullAnswer: "在 FunPlus，我参与了互动广告素材平台的 Web 前端开发。互动广告允许用户与广告内容互动，这个平台供用户管理素材并在线编辑。我用 React 和 Next.js 开发了部分 Web 界面，也参与了按目标渠道组织素材的工作。产品支持 AppLovin、Unity 和 Google Ads 等十多个渠道。平台部分的工作主要是改善素材准备、编辑和管理体验。Web SDK 和 Cocos 框架属于相关层，负责各自的运行时问题。",
        talkingPoints: [
          "互动广告素材",
          "在线编辑",
          "按渠道组织素材"
        ],
        followUps: [
          "编辑器用户通常先做什么？",
          "前端工作和 SDK 在哪里衔接？"
        ]
      }
      },
      {
        id: "channels",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How did you organize a creative workflow around different advertising channels?",
        explanationZh: "把已实现的素材组织与可选的渠道建模建议区分开，避免虚构规则引擎。",
        quickAnswer: "We built a React and Next.js interface for editing and managing assets around advertising channels. The design challenge is keeping a common editing flow useful when channels have different requirements. I would keep the shared steps consistent and put channel-specific behavior where it is needed.",
        fullAnswer: "The platform gave users one place to manage and edit playable assets, with workflows organized around several ad channels. I contributed to the web interface and online editing work. The technical trade-off is how much to share between channels. Common steps give users a predictable flow. If a channel has a requirement the others do not, putting it into a generic form can make that form harder to understand. I would choose a real asset and compare two target channels to see where their preparation needs diverge. The separate Web SDK layer handled runtime integration with networks.",
        talkingPoints: [
          "Common asset workflow",
          "Channel-specific requirements",
          "Runtime handled by SDK layer"
        ],
        followUps: [
          "Which requirement differed between two channels?",
          "Where would you place a channel-specific validation check?"
        ],
        vocabulary: [
          {
            term: "channel requirement",
            meaningZh: "渠道要求"
          },
          {
            term: "runtime integration",
            meaningZh: "运行时集成"
          }
        ],
        needsConfirmation: [
          "确认真实差异示例、编辑器的数据格式及渠道校验位置。"
        ],
        star: {
          situation: "Playable assets needed to be prepared for several advertising channels.",
          task: "Make asset preparation and online editing usable across those channels.",
          action: "Build React and Next.js frontend interfaces and organize assets by channel.",
          result: "The platform supported asset management and delivery scenarios for more than ten channels."
        },
      explanationEn: "Distinguish how you organized assets in the product from how you might model channel requirements. Only describe an implemented rule engine if you can verify it.",
      needsConfirmationEn: [
        "Confirm a real example of channel differences, the editor's data format, and where any channel validation happened."
      ],
      zh: {
        question: "你们如何围绕不同广告渠道组织素材工作流？",
        quickAnswer: "我们用 React 和 Next.js 开发界面，按广告渠道编辑和管理素材。设计上的挑战是渠道的要求各不相同时，如何让共用的编辑流程依然好用。我会保持共用步骤一致，在有需要的地方处理渠道专属行为。",
        fullAnswer: "用户可以在一个平台上管理和编辑互动广告素材，工作流按不同广告渠道组织。我参与了 Web 界面和在线编辑部分。技术取舍在于各渠道之间要共用到什么程度。统一的步骤让用户能预期接下来怎么做。如果某个渠道有专属要求，硬塞进通用表单可能让表单更难理解。我会挑选一份真实素材，对比两个目标渠道的准备步骤，找出两者的实际差异。独立的 Web SDK 层负责运行时和广告网络的集成。",
        talkingPoints: [
          "共用的素材工作流",
          "渠道特定要求",
          "SDK 层处理运行时集成"
        ],
        followUps: [
          "举例说说两个渠道的哪项要求不同？",
          "你会把某个渠道专属的校验放在哪里？"
        ],
        star: {
          situation: "互动广告素材需要为多个渠道做好准备。",
          task: "让同一平台能为这些渠道准备素材并在线编辑。",
          action: "开发 React 和 Next.js 前端，并按渠道组织素材。",
          result: "平台支持十多个渠道的素材管理和交付场景。"
        }
      }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "What does supporting more than ten channels tell you about the platform's value?",
        explanationZh: "把渠道覆盖这个已记载指标与效率、上线率、广告效果分开说。",
        quickAnswer: "The platform supported asset management and delivery use cases across more than ten channels. That is a measure of coverage. To understand operational value, I would also look at how long it took to prepare a creative, how often a delivery needed rework, and why.",
        fullAnswer: "The documented scope was more than ten advertising channels, including AppLovin, Unity, Facebook, Google Ads, and Moloco. That gives an interviewer a concrete sense of the platform's coverage. To connect that coverage to operations, I would follow a representative asset from preparation to channel delivery. I would compare the time, repeated edits, and delivery failures with a similar workflow using the earlier process. I would check the requirements of each channel so the comparison is fair. Channel coverage is the evidence I can state today. A claim about hours saved or ad performance needs its own records.",
        talkingPoints: [
          "More than ten channels",
          "Coverage versus operational performance",
          "Measure comparable deliveries"
        ],
        followUps: [
          "Which records would show delivery rework?",
          "How would you verify that a channel was actively used?"
        ],
        vocabulary: [
          {
            term: "channel coverage",
            meaningZh: "渠道覆盖范围"
          },
          {
            term: "delivery rework",
            meaningZh: "交付返工"
          }
        ],
        needsConfirmation: [
          "确认活跃渠道、投放记录和素材交付效率指标。"
        ],
      explanationEn: "Treat channel coverage as the documented measure. Discuss efficiency, launch rates, and ad performance separately.",
      needsConfirmationEn: [
        "Confirm active channels, ad delivery records, and the metrics used to measure asset delivery efficiency."
      ],
      zh: {
        question: "支持十多个渠道，能说明这个平台具有什么价值？",
        quickAnswer: "平台支持十多个渠道的素材管理和交付场景，这可以衡量渠道覆盖范围。我还会查看准备一份素材需要多久、交付时多久出现一次返工，以及返工的原因，据此判断平台在实际运营中的价值。",
        fullAnswer: "文档记录的覆盖范围是十多个广告渠道，包括 AppLovin、Unity、Facebook、Google Ads 和 Moloco。这能直接说明平台支持的渠道范围。要衡量这种覆盖对运营的价值，我会跟踪一份有代表性的素材从准备到交付给渠道的全过程。我会与旧流程中类似的素材交付对比，记录用时、反复修改和交付失败的情况。我也会核对各渠道的要求，让对比建立在相近条件下。目前有依据的是渠道覆盖范围。要说节省了多少工时或改善了广告效果，需要相应的记录。",
        talkingPoints: [
          "覆盖十多个渠道",
          "分别看覆盖范围和运营表现",
          "衡量可比的交付任务"
        ],
        followUps: [
          "哪些记录能反映交付返工？",
          "你会怎么核实某个渠道是否真的有人使用？"
        ]
      }
      }
    ]
  },
  {
    slug: "web-playable-sdk",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/funplus-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did the Web Playable SDK provide to creative developers?",
        explanationZh: "说明 SDK 怎样把可玩广告代码与广告网络连接起来，再限定个人适配贡献。",
        quickAnswer: "The SDK was a TypeScript adapter between web playable content and advertising networks. I contributed to integration work for requirements from MRAID, Google, Facebook, and Vungle. We organized network capabilities behind shared interfaces so a consuming creative could use a common way to call them.",
        fullAnswer: "At FunPlus, I contributed to the Web Playable SDK and analysis work. The SDK sat between the playable content and the advertising environment it ran in. I used TypeScript to help organize requirements from MRAID, Google, Facebook, and Vungle into shared interfaces. That gave creative projects and the platform a reusable integration layer. For an interviewer, I would distinguish the creative code that presents the ad from the SDK that handles network-specific capabilities. My contribution was to the latter. I would use one real interface and adapter example to explain what a consuming project had to know.",
        talkingPoints: [
          "SDK adapter layer",
          "Shared TypeScript interfaces",
          "Supported network requirements"
        ],
        followUps: [
          "Which adapter did you work on directly?",
          "What does consuming code know about the target network?"
        ],
        vocabulary: [
          {
            term: "adapter layer",
            meaningZh: "适配层"
          },
          {
            term: "consuming project",
            meaningZh: "调用 SDK 的项目"
          }
        ],
        needsConfirmation: [
          "确认自己负责的适配器、接口名和可公开实现。"
        ],
      explanationEn: "Explain how the SDK connects web playable code to ad networks. Be precise about the adapters you contributed to.",
      needsConfirmationEn: [
        "Confirm which adapters you owned, their interface names, and the implementation details you can share."
      ],
      zh: {
        question: "Web Playable SDK 为互动广告开发者提供了什么？",
        quickAnswer: "这个 SDK 是 Web 互动广告内容和广告网络之间的 TypeScript 适配层。我参与了 MRAID、Google、Facebook 和 Vungle 相关的接入工作。我们把渠道能力封装在共用接口后面，让素材代码可以通过统一方式调用它们。",
        fullAnswer: "在 FunPlus，我参与了 Web Playable SDK 和相关分析工作。这个 SDK 位于互动广告内容和它所运行的广告环境之间。我用 TypeScript 协助把 MRAID、Google、Facebook 和 Vungle 的要求整理成共用接口，让素材项目和平台可以使用同一套集成层。和面试官讲的时候，我会区分展示广告的素材代码和处理渠道特定能力的 SDK，我的贡献在 SDK 这部分。我会选一个实际接口和适配器举例，说明接入方需要了解什么。",
        talkingPoints: [
          "SDK 适配层",
          "共用的 TypeScript 接口",
          "已支持的广告网络要求"
        ],
        followUps: [
          "你直接做了哪个适配器？",
          "调用 SDK 的代码需要知道哪些目标渠道信息？"
        ]
      }
      },
      {
        id: "interface",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "What trade-off comes with hiding network differences behind one SDK interface?",
        explanationZh: "说明为什么共用接口有价值，并用条件语气讨论某渠道特有能力。",
        quickAnswer: "A shared interface lets the creative call a capability without handling every network's requirements itself. The trade-off is that networks can differ in what they support. I would keep the shared contract clear and make important capability differences explicit when callers need to handle them.",
        fullAnswer: "The difficulty was providing one integration layer for creative projects that ran across different advertising environments. I contributed to the TypeScript interface work that put network requirements behind shared contracts. A common interface keeps creative code independent of those details. It can also become hard to use if it assumes every environment has the same capabilities. I would start by comparing the behavior that callers need across two supported networks. For meaningful differences, I would document the behavior and test it in the target environment. That is how I would reason about the trade-off before describing an actual adapter case.",
        talkingPoints: [
          "Common caller contract",
          "Optional capabilities",
          "Test in the target environment"
        ],
        followUps: [
          "How would you represent an unsupported capability?",
          "What would you test outside a normal browser?"
        ],
        vocabulary: [
          {
            term: "capability",
            meaningZh: "运行环境提供的能力"
          },
          {
            term: "host environment",
            meaningZh: "宿主运行环境"
          }
        ],
        needsConfirmation: [
          "确认真实渠道差异、降级方式与适配测试环境。"
        ],
        star: {
          situation: "Web playable ads needed to run across several network environments.",
          task: "Give creative projects a reusable integration foundation.",
          action: "Organize network requirements behind standardized TypeScript interfaces.",
          result: "Consuming projects had a shared layer for network integration."
        },
      explanationEn: "Explain the value of a shared interface. Discuss a channel-specific capability as a hypothetical unless you can verify the example.",
      needsConfirmationEn: [
        "Confirm an actual channel difference, the fallback behavior, and the integration test environment."
      ],
      zh: {
        question: "用统一的 SDK 接口屏蔽渠道差异，有什么取舍？",
        quickAnswer: "共用接口可以让素材代码调用某项能力，无须自行处理各广告网络的接入要求。取舍在于不同渠道支持的能力可能不一样。我会保持共用约定清晰，在调用方确实需要处理时，把重要的能力差异明确表示出来。",
        fullAnswer: "难点是用同一个集成层支持运行在不同广告环境中的素材项目。我参与了 TypeScript 接口的开发，把各网络的接入要求放在共用约定后面。统一接口可以让素材代码和这些细节解耦。如果接口假定每个环境都有相同的能力，实际使用时可能会变得困难。我会先比较两个已支持渠道中调用方需要的行为。对确实有影响的差异，我会明确记录，并在目标环境中测试。讲具体适配器案例前，我会用这些问题解释自己如何判断这项取舍。",
        talkingPoints: [
          "共用的调用约定",
          "可选能力",
          "在目标环境中测试"
        ],
        followUps: [
          "你会怎么表示某项能力不受支持？",
          "哪些测试需要放到普通浏览器之外做？"
        ],
        star: {
          situation: "Web 互动广告需要在多个广告网络环境中运行。",
          task: "为素材项目提供可复用的接入基础。",
          action: "把广告网络的接入要求整理到标准化的 TypeScript 接口中。",
          result: "接入方可以通过共用层集成广告网络。"
        }
      }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "How would you measure whether the SDK made network integrations easier?",
        explanationZh: "已确认成果是统一接口，量化要比较类似素材接入渠道的工时与返工。",
        quickAnswer: "The SDK gave creative projects a shared interface for several networks. I would measure its value by comparing the work to adapt similar creatives to the same set of networks. I would also include test effort and support requests after delivery.",
        fullAnswer: "The engineering outcome was a reusable TypeScript integration layer. To measure benefit, I would choose similar creatives and compare how much network-specific work each needed before reaching the same target channels. I would track time spent integrating and testing, as well as changes required after a delivery failed. A fair comparison would use similar network requirements and creative complexity. I would also account for maintenance of the adapters, because that work still exists at the SDK level. The baseline would need to come from real projects or release records. The common interface is the outcome I can explain directly.",
        talkingPoints: [
          "Shared integration layer",
          "Compare similar creatives",
          "Include adapter upkeep"
        ],
        followUps: [
          "How would you find recurring integration failures?",
          "What would tell you that the shared contract remained easy to adopt?"
        ],
        vocabulary: [
          {
            term: "integration effort",
            meaningZh: "集成投入"
          },
          {
            term: "adapter maintenance",
            meaningZh: "维护适配器的工作"
          }
        ],
        needsConfirmation: [
          "确认 SDK 使用方、集成耗时和渠道测试记录。"
        ],
      explanationEn: "State the confirmed result, a shared interface. Quantify its benefit by comparing integration time and rework for similar creatives.",
      needsConfirmationEn: [
        "Confirm SDK consumers, integration time, and records from testing against the channels."
      ],
      zh: {
        question: "你会如何衡量这个 SDK 是否简化了广告网络接入？",
        quickAnswer: "SDK 为素材项目提供了接入多个广告网络的共用接口。我会比较相似素材适配到同一批渠道所需的工作量，也会把测试投入和交付后的支持请求纳入衡量。",
        fullAnswer: "已确认的工程成果是一套可复用的 TypeScript 集成层。要衡量它带来的收益，我会选取相似的素材，对比它们接入同样的目标渠道之前需要做多少渠道专属工作。我会记录集成和测试用时，也会记录交付失败后需要做的修改。对比时要尽量保证渠道要求和素材复杂度相近。我也会计入适配器维护成本，因为这部分工作仍要在 SDK 层完成。基线需要来自真实项目或发布记录。我目前可以直接说明的成果是这套共用接口。",
        talkingPoints: [
          "共用集成层",
          "对比相似素材",
          "计入适配器维护成本"
        ],
        followUps: [
          "你会如何找出反复出现的接入失败？",
          "什么证据能说明共用接口仍然易于接入？"
        ]
      }
      }
    ]
  },
  {
    slug: "cocos-playable-framework",
    sources: [
      "src/resources/resume-projects.ts",
      "src/components/funplus-case-study.tsx"
    ],
    questions: [
      {
        id: "role",
        topics: [
          "overview",
          "responsibilities"
        ],
        question: "What did you build for playable ads in Cocos Creator?",
        explanationZh: "将引擎 SDK、RPG 框架和可复用组件说清楚，不扩大到负责广告投放。",
        quickAnswer: "I contributed to a playable SDK and framework built with Cocos Creator and TypeScript. My work included an RPG-oriented framework and reusable components. Those gave playable ad projects shared engine-side pieces for organizing gameplay and UI.",
        fullAnswer: "The Cocos project provided engine-side foundations for playable ads. We used Cocos Creator 3.8 and TypeScript. I contributed to the SDK and framework and developed an RPG-oriented framework along with reusable components. The idea was to give an individual creative project common pieces it could use to organize gameplay and UI. That meant my work included shared code that several creatives could potentially build on. The creative platform was where online asset management and editing happened. The Web SDK addressed ad network integration. I can describe my Cocos work specifically in terms of the engine framework and reusable components.",
        talkingPoints: [
          "Cocos Creator and TypeScript",
          "RPG-oriented framework",
          "Reusable gameplay and UI pieces"
        ],
        followUps: [
          "Which component could a creative project reuse?",
          "What belonged to the RPG framework?"
        ],
        vocabulary: [
          {
            term: "engine-side foundation",
            meaningZh: "引擎侧基础能力"
          },
          {
            term: "gameplay",
            meaningZh: "玩法交互"
          }
        ],
        needsConfirmation: [
          "确认实际可举例的组件、公开范围和消费项目。"
        ],
      explanationEn: "Describe the engine SDK, RPG framework, and reusable components. Keep the scope of your role separate from running ad campaigns.",
      needsConfirmationEn: [
        "Confirm a component you can use as a real example, what you can share, and which projects used it."
      ],
      zh: {
        question: "你用 Cocos Creator 为互动广告做了什么？",
        quickAnswer: "我参与开发了基于 Cocos Creator 和 TypeScript 的互动广告 SDK 和框架。我做过面向 RPG 的框架和可复用组件。这些能力让互动广告项目可以用共用的引擎侧代码来组织玩法和界面。",
        fullAnswer: "Cocos 项目为互动广告提供引擎侧基础能力。我们使用了 Cocos Creator 3.8 和 TypeScript。我参与了 SDK 和框架的开发，也开发了面向 RPG 的框架和可复用组件。目的是为单个素材项目提供能够组织玩法和界面的共用模块，因此我做的部分共享代码可以供多个素材项目基于它开发。素材平台负责在线管理和编辑，Web SDK 负责接入广告网络。我可以具体说明的是 Cocos 的引擎框架和可复用组件。",
        talkingPoints: [
          "Cocos Creator 和 TypeScript",
          "面向 RPG 的框架",
          "可复用的玩法和界面模块"
        ],
        followUps: [
          "素材项目可以复用哪些组件？",
          "RPG 框架包含哪些部分？"
        ]
      }
      },
      {
        id: "reuse",
        topics: [
          "challenges",
          "problem-solving",
          "decisions",
          "trade-offs"
        ],
        question: "How would you decide which Cocos components belong in the shared framework?",
        explanationZh: "先讲已有通用组件与 RPG 层，再用假设说明抽象时如何判断是否共用。",
        quickAnswer: "The Cocos work included a general framework, an RPG-oriented framework, and reusable components. I would use the shared layer for behavior that multiple creatives need in the same form. The trade-off is that extracting something too early can turn creative-specific differences into complicated options.",
        fullAnswer: "When you are building several playable ads, it helps to have common engine-side pieces for recurring work. We had a general Cocos framework along with an RPG-oriented framework and reusable components. I developed shared TypeScript code and RPG framework pieces. For a prospective component, I would compare how two real creatives need to use it. If they share behavior and integration points, I would consider moving it into the framework. If the rules vary with the particular creative, I would keep those rules in that project. A shared change should be checked in the consuming projects because it can affect them together.",
        talkingPoints: [
          "General and RPG-specific reuse",
          "Compare actual consumers",
          "Test shared changes in consuming projects"
        ],
        followUps: [
          "When would you keep a component specific to an ad?",
          "How would you verify a shared API change?"
        ],
        vocabulary: [
          {
            term: "consumer project",
            meaningZh: "使用框架的广告项目"
          },
          {
            term: "shared component",
            meaningZh: "可复用组件"
          }
        ],
        needsConfirmation: [
          "确认一个实际抽象场景、消费者和兼容性取舍。"
        ],
        star: {
          situation: "Playable projects needed engine-side foundations for gameplay and UI.",
          task: "Provide reusable pieces for Cocos projects.",
          action: "Build SDK, framework, RPG framework, and shared components in TypeScript.",
          result: "The projects had a shared engine-level foundation to build on."
        },
      explanationEn: "Start with the shared components and the RPG layer that existed. Use a hypothetical example to explain when you would share an abstraction.",
      needsConfirmationEn: [
        "Confirm an actual abstraction decision, which projects consumed it, and the compatibility trade-off."
      ],
      zh: {
        question: "你会如何判断哪些 Cocos 组件应该放进共用框架？",
        quickAnswer: "Cocos 部分包括通用框架、面向 RPG 的框架和可复用组件。如果多个素材需要相同的行为，我会考虑把它放在共用层。取舍在于抽象得太早，可能会把每个素材的差异变成复杂的配置选项。",
        fullAnswer: "开发多款互动广告时，共用的引擎侧模块有助于减少重复工作。我们既有通用的 Cocos 框架，也有面向 RPG 的框架和可复用组件。我开发了共用的 TypeScript 代码和部分 RPG 框架。如果某个组件可能需要复用，我会对比两个真实素材项目的用法。如果行为和接入点相同，我会考虑把它移进框架。如果规则因素材而异，我会让各项目保留自己的规则。修改共用代码时，我也会在实际使用它的项目中验证，因为同一次改动可能影响多个项目。",
        talkingPoints: [
          "通用与 RPG 专属复用",
          "对比实际使用方",
          "在接入项目中验证共用层的改动"
        ],
        followUps: [
          "什么时候会把组件留在单个广告项目中？",
          "你会怎样验证共用 API 的改动？"
        ],
        star: {
          situation: "互动广告项目需要引擎侧的玩法和界面基础能力。",
          task: "为 Cocos 项目提供可复用的模块。",
          action: "用 TypeScript 开发 SDK、通用框架、RPG 框架和共享组件。",
          result: "项目得以在共用的引擎层基础上继续开发。"
        }
      }
      },
      {
        id: "value",
        topics: [
          "outcomes",
          "business-impact"
        ],
        question: "What evidence would tell you the Cocos framework saved production work?",
        explanationZh: "先讲已交付的共用能力，再以同类项目比较重复搭建成本。",
        quickAnswer: "The framework provided engine-level code and reusable components for playable projects. I would measure reuse by checking which projects consume those pieces, then comparing the setup effort of similar creatives. I would include framework maintenance and the work needed to adapt a component to a new ad.",
        fullAnswer: "I would start by choosing a piece of common setup that the framework actually provided. Then I would check how projects used that piece and compare with a similar creative that had to set up the same behavior manually. I would look at hands-on engineering effort and how much custom work still remained, while including time spent updating the shared framework. The documented outcome was a common Cocos foundation, including an RPG-oriented framework and reusable components. I can describe that capability today. A production savings claim would need real creative timelines and a comparison of projects with similar scope.",
        talkingPoints: [
          "Verify consumers",
          "Compare equivalent setup",
          "Account for shared maintenance"
        ],
        followUps: [
          "What would make two ads comparable?",
          "How would you capture setup effort across multiple teams?"
        ],
        vocabulary: [
          {
            term: "repeated setup",
            meaningZh: "重复搭建工作"
          },
          {
            term: "production effort",
            meaningZh: "制作投入"
          }
        ],
        needsConfirmation: [
          "确认复用项目名单、搭建时间和组件维护数据。"
        ],
      explanationEn: "State what the shared framework delivered first. Compare equivalent setup work across similar projects when estimating savings.",
      needsConfirmationEn: [
        "Confirm the projects that reused the framework, recorded setup times, and component maintenance data."
      ],
      zh: {
        question: "什么证据能说明 Cocos 框架减少了制作工作量？",
        quickAnswer: "框架为互动广告项目提供引擎侧代码和可复用组件。衡量复用时，我会核实哪些项目用了这些能力，再比较相似素材的搭建工作量。我也会计入维护框架和把组件适配到新广告所需的工作。",
        fullAnswer: "我会先挑出一项框架确实已提供的共用搭建工作。然后查看不同项目如何使用它，再和必须手动实现相同行为的同类素材对比。我会看实际工程投入和剩余的定制工作量，也会计入更新共用框架花的时间。已有记录的成果是一套共用的 Cocos 基础，包括面向 RPG 的框架和可复用组件。这是我目前能明确说明的能力。要说它节省了多少制作投入，需要真实的素材开发时间记录，并与范围相近的项目比较。",
        talkingPoints: [
          "核实组件使用方",
          "比较等价的搭建工作",
          "计入共用框架维护成本"
        ],
        followUps: [
          "什么条件可以让两个广告项目具有可比性？",
          "你会怎样记录不同团队的初始搭建工作量？"
        ]
      }
      }
    ]
  }
] satisfies KaratProject[];
