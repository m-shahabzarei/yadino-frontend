import {aiTools} from "@/mock/tools";
import {toolExperiences} from "@/mock/tool-experiences";
import type {
  ChatConversation,
  FlashcardItem,
  GenerationSession,
  SlideItem,
  ToolDraft,
  ToolResult,
  ToolSlug,
} from "@/types";

function createId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 10)}`;
}

export function getToolBySlug(slug: string) {
  return aiTools.find((tool) => tool.slug === slug) ?? null;
}

export function getToolExperienceBySlug(slug: string) {
  return toolExperiences[slug as ToolSlug] ?? null;
}

export function createInitialToolDraft(toolSlug: ToolSlug): ToolDraft {
  const tool = getToolBySlug(toolSlug);
  const experience = getToolExperienceBySlug(toolSlug);

  const settings = Object.fromEntries(
    (experience?.settings ?? []).map((setting) => [setting.key, setting.defaultValue])
  );

  return {
    toolSlug,
    title: tool?.shortTitle ?? "ابزار هوشمند",
    prompt: "",
    uploadedFileName: null,
    settings,
    updatedAt: new Date().toISOString(),
  };
}

function normalizePrompt(prompt: string) {
  const trimmed = prompt.trim();
  return trimmed || "موضوع آموزشی شما";
}

function buildFlashcards(prompt: string): FlashcardItem[] {
  const topic = normalizePrompt(prompt);

  return [
    {
      question: `${topic} دقیقاً به چه مسئله‌ای پاسخ می‌دهد؟`,
      answer: `این مفهوم به درک بهتر مسئله اصلی ${topic} و کاربرد آن در موقعیت آموزشی کمک می‌کند.`,
      hint: "روی تعریف، کاربرد و مثال تمرکز کنید.",
    },
    {
      question: `سه نکته کلیدی درباره ${topic} چیست؟`,
      answer: "تعریف شفاف، مثال عملی و ارتباط آن با تجربه یادگیرنده سه محور اصلی هستند.",
    },
    {
      question: `یک مثال ساده برای توضیح ${topic} ارائه کنید.`,
      answer: "از یک سناریوی روزمره یا کلاسی استفاده کنید تا مفهوم برای مخاطب ملموس شود.",
    },
    {
      question: `اشتباه رایج در یادگیری ${topic} چیست؟`,
      answer: "حفظ‌کردن بدون کاربرد و بدون مثال زدن، رایج‌ترین مانع در تثبیت این موضوع است.",
    },
  ];
}

function buildSlides(prompt: string): SlideItem[] {
  const topic = normalizePrompt(prompt);

  return [
    {
      title: "شروع مسئله",
      bullets: [
        `چرا ${topic} اکنون اهمیت دارد؟`,
        "تعریف سریع مسئله برای جلب توجه مخاطب",
        "یک آمار یا مشاهده اولیه برای ورود به بحث",
      ],
      note: "ارائه را با یک سوال یا مثال واقعی شروع کنید.",
    },
    {
      title: "درک مفهوم",
      bullets: [
        `تعریف روشن ${topic}`,
        "مرز بین برداشت درست و نادرست",
        "مثال ساده و قابل فهم",
      ],
    },
    {
      title: "کاربرد عملی",
      bullets: [
        "سناریوی اجرایی در کلاس یا محیط واقعی",
        "مزایای ملموس برای مخاطب",
        "شاخص موفقیت در اجرا",
      ],
    },
    {
      title: "جمع‌بندی و اقدام بعدی",
      bullets: [
        "سه نکته به‌یادماندنی",
        "CTA یا قدم بعدی پیشنهادی",
        "دعوت به پرسش و تعامل",
      ],
    },
  ];
}

export function buildMockGenerationResult(toolSlug: ToolSlug, draft: ToolDraft): ToolResult {
  const prompt = normalizePrompt(draft.prompt);

  switch (toolSlug) {
    case "flashcard-generator":
      return {
        summary: `یک مجموعه فلش‌کارت برای «${prompt}» با تمرکز بر مرور سریع، بازیابی فعال و یادگیری عمیق ساخته شد.`,
        downloadableLabel: "دانلود فلش‌کارت‌ها",
        editHint: "می‌توانید تعداد کارت‌ها یا سطح دشواری را تغییر دهید.",
        flashcards: buildFlashcards(prompt),
      };
    case "lesson-plan-generator":
      return {
        summary: `طرح درسی ساختاریافته برای «${prompt}» با شروع، فعالیت اصلی، تمرین و ارزیابی نهایی آماده شد.`,
        downloadableLabel: "دانلود طرح درس",
        editHint: "مدت جلسه و نوع مخاطب روی ساختار نهایی اثر می‌گذارند.",
        sections: [
          {
            title: "اهداف جلسه",
            content: `یادگیرنده در پایان این جلسه باید بتواند موضوع «${prompt}» را توضیح دهد و در یک مثال واقعی به کار ببرد.`,
            bullets: ["درک مفهوم اصلی", "تحلیل نمونه کاربردی", "تمرین کوتاه پایانی"],
          },
          {
            title: "جریان کلاس",
            content: "آغاز تعاملی، توضیح مفهومی، فعالیت گروهی و جمع‌بندی فردی در یک ساختار پیوسته چیده شده‌اند.",
            bullets: ["شروع ۱۰ دقیقه‌ای", "بدنه ۳۵ دقیقه‌ای", "ارزیابی ۱۵ دقیقه‌ای"],
          },
          {
            title: "ارزیابی",
            content: "یک ارزیابی سریع مبتنی بر عملکرد و یک سوال باز برای سنجش انتقال یادگیری پیشنهاد شده است.",
          },
        ],
      };
    case "powerpoint-generator":
      return {
        summary: `ساختار ارائه برای «${prompt}» با روایت روشن، اسلایدهای کلیدی و مسیر پیشنهادی ارائه آماده شد.`,
        downloadableLabel: "دانلود ساختار ارائه",
        editHint: "تعداد اسلاید و سبک روایت را می‌توانید دوباره تنظیم کنید.",
        slides: buildSlides(prompt),
      };
    case "image-generator":
      return {
        summary: `یک پیش‌نمایش تصویری برای «${prompt}» با حال‌وهوای ${draft.settings.style ?? "minimal"} تولید شد.`,
        downloadableLabel: "دانلود پیش‌نمایش تصویر",
        editHint: "تغییر نسبت یا نورپردازی می‌تواند خروجی را بهینه‌تر کند.",
        imagePreview: {
          title: "پیش‌نمایش تصویر",
          caption: `استایل ${draft.settings.style ?? "minimal"} · نسبت ${draft.settings.ratio ?? "16:9"} · نور ${draft.settings.lighting ?? "soft"}`,
          accent: "from-violet-500 via-indigo-500 to-sky-500",
        },
        sections: [
          {
            title: "توضیح صحنه",
            content: `ترکیب‌بندی بصری بر پایه «${prompt}» با تاکید بر وضوح، عمق و خوانایی برای خروجی دیجیتال شکل گرفته است.`,
          },
        ],
      };
    case "video-generator":
      return {
        summary: `پیش‌نمایش ویدیویی برای «${prompt}» با ساختار صحنه، ریتم و CTA نهایی طراحی شد.`,
        downloadableLabel: "دانلود سناریوی ویدیو",
        editHint: "با تغییر مدت و استایل می‌توانید سناریوهای متفاوتی بگیرید.",
        videoPreview: {
          title: "پیش‌نمایش ویدیویی",
          caption: `مدت ${draft.settings.duration ?? "30"} ثانیه · ریتم ${draft.settings.pace ?? "dynamic"} · استایل ${draft.settings.style ?? "product"}`,
          accent: "from-fuchsia-500 via-violet-500 to-cyan-500",
        },
        sections: [
          {
            title: "روایت ویدیو",
            content: "شروع با هوک سریع، ارائه ارزش اصلی، نمایش نمونه و پایان با دعوت به اقدام طراحی شده است.",
            bullets: ["هوک آغازین", "نمایش مزیت اصلی", "CTA انتهایی"],
          },
        ],
      };
    case "custom-chatbot":
      return {
        summary: `چارچوب اولیه یک چت‌بات برای «${prompt}» با لحن ${draft.settings.persona ?? "mentor"} ساخته شد.`,
        downloadableLabel: "دانلود مشخصات بات",
        editHint: "دامنه دانش و پیام خوشامد را می‌توانید قبل از اتصال نهایی تنظیم کنید.",
        chatbotCapabilities: [
          {
            title: "پاسخ‌گویی هدایت‌شده",
            description: "بات می‌تواند بر اساس سناریوی شما به پرسش‌های پرتکرار پاسخ‌های ساختاریافته بدهد.",
          },
          {
            title: "شخصیت قابل تنظیم",
            description: "لحن، پیام خوشامد و سطح رسمی‌بودن برای مخاطب موردنظر شما شخصی‌سازی می‌شود.",
          },
          {
            title: "آماده اتصال به دانش واقعی",
            description: "ساختار خروجی برای اتصال به اسناد، FAQ و داده‌های سازمانی در مرحله بعدی آماده است.",
          },
        ],
        sections: [
          {
            title: "نقش بات",
            content: `این بات برای پوشش سناریوی «${prompt}» و پاسخ‌گویی در دامنه ${draft.settings.knowledgeScope ?? "course"} طراحی شده است.`,
          },
        ],
      };
    case "ai-chat":
      return {
        summary: `پاسخ اولیه برای گفت‌وگو درباره «${prompt}» آماده شد.`,
        downloadableLabel: "دانلود خلاصه گفتگو",
      };
    default:
      return {
        summary: `خروجی آزمایشی برای «${prompt}» آماده شد.`,
        downloadableLabel: "دانلود خروجی",
      };
  }
}

export function createInitialGenerationSession(toolSlug: ToolSlug, draft: ToolDraft): GenerationSession {
  return {
    id: createId("session"),
    toolSlug,
    status: "loading",
    progress: 0,
    currentStep: 0,
    startedAt: new Date().toISOString(),
    draft,
  };
}

export function buildMockChatReply(prompt: string, modelLabel: string) {
  const topic = normalizePrompt(prompt);

  return `بر اساس درخواست شما درباره «${topic}»، پیشنهاد می‌کنم پاسخ را در سه لایه پیش ببریم: ۱) یک شروع کوتاه برای جلب توجه مخاطب، ۲) یک بدنه ساختاریافته با مثال روشن، و ۳) یک جمع‌بندی عملی با اقدام بعدی. اگر بخواهید، می‌توانم همین حالا نسخه‌ای مخصوص مدل «${modelLabel}» با لحن حرفه‌ای و قابل استفاده در کلاس یا محتوا هم آماده کنم.`;
}

export function buildConversationTitle(prompt: string) {
  return normalizePrompt(prompt).slice(0, 36);
}

export function buildConversationWithReply(prompt: string, modelLabel: string, attachment?: string | null): ChatConversation {
  const now = new Date().toISOString();
  const reply = buildMockChatReply(prompt, modelLabel);

  return {
    id: createId("conv"),
    title: buildConversationTitle(prompt),
    model: modelLabel,
    updatedAt: now,
    messages: [
      {
        id: createId("msg"),
        role: "user",
        content: normalizePrompt(prompt),
        attachments: attachment ? [attachment] : undefined,
        createdAt: now,
        status: "sent",
      },
      {
        id: createId("msg"),
        role: "assistant",
        content: reply,
        createdAt: now,
        status: "typing",
      },
    ],
  };
}
