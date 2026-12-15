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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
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
        ]
      }
    ]
  }
] satisfies KaratProject[];
