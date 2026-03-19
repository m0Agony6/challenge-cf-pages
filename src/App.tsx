import { useEffect, useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  Globe,
  Layers,
  Leaf,
  Microscope,
  Send,
  ShieldCheck,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { OriginPredictorModal } from './OriginPredictor';

type ModuleKey = 'nose' | 'spectral' | 'ifformer';

type ModuleDetail = {
  key: ModuleKey;
  name: string;
  label: string;
  summary: string;
  description: string;
  metrics: Array<{ label: string; value: string }>;
  bullets: string[];
};

const NAV_ITEMS = [
  { label: '研究背景', href: '#background' },
  { label: '技术方案', href: '#tech' },
  { label: '结果验证', href: '#results' },
  { label: '应用场景', href: '#applications' },
];

const HERO_METRICS = [
  { label: '电子鼻传感器', value: '10 路' },
  { label: '高光谱波段', value: '520 个' },
  { label: '模型参数量', value: '0.24 M' },
];

const CHALLENGE_CARDS = [
  {
    title: '政策驱动明确',
    text: '围绕农业农村现代化和食品安全治理，项目聚焦农产品质量追溯、地理标志保护与智慧农业场景。',
    points: ['对接地理标志保护、质量追溯和食品安全治理要求。', '契合特色农业数字化、标准化和品牌化的发展方向。'],
  },
  {
    title: '传统方法效率低',
    text: '理化检测成本高、耗时长且破坏样本，人工感官鉴定又受经验影响，难以稳定复核。',
    points: ['实验室流程长，难以支撑高频次、分布式现场抽检。', '人工经验判断主观性强，结果一致性和复核性不足。'],
  },
  {
    title: '产业端亟需快检',
    text: '地标农产品、道地药材和高端粮油都需要一种能在产地、仓储和流通端落地的无损识别方式。',
    points: ['企业端需要更快完成入厂验收、批次筛查与风险预警。', '监管端需要更低成本建立来源核验与流通追溯能力。'],
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: '样本进入检测位',
    text: '花生、小米、枸杞等样本在恒定温湿环境下完成编号、称量与原位摆放，整个前处理过程不破坏样本形态。',
    detail: '这一环节重点保证样本状态一致，避免因人为处理差异带来额外误差，为后续气味与光谱采集建立统一基线。',
    output: '输出：标准化样本状态与检测条件',
  },
  {
    step: '02',
    title: '电子鼻采集挥发物',
    text: 'PEN3 电子鼻对样本释放的挥发性有机物进行连续响应采集，记录 10 路传感器的动态变化曲线。',
    detail: '系统可将不同产区样本在气味组成上的细微差别转化为时间序列特征，是实现快速无损初筛的重要信息来源。',
    output: '输出：VOCs 响应曲线与嗅觉特征序列',
  },
  {
    step: '03',
    title: '高光谱记录微观差异',
    text: '覆盖 380-1038 nm 的高光谱系统同步采集样本在不同波段下的反射信息，捕捉纹理、色泽与成分差异。',
    detail: '相比普通图像，这一部分不仅能反映外观变化，还能保留与内部化学键、含水量和组成结构相关的判别信息。',
    output: '输出：光谱立方体数据与关键波段特征',
  },
  {
    step: '04',
    title: 'IFFormer 融合判别',
    text: 'IFFormer 对电子鼻序列和高光谱特征进行跨模态融合，搜索两类数据中的共同重要信息并完成分类判别。',
    detail: '模型在保持轻量化的同时提升了多品类、多产区场景下的识别稳定性，可直接服务产地溯源与现场快检部署。',
    output: '输出：产地识别结果、准确率指标与部署结果',
  },
];

const MODULE_DETAILS: Record<ModuleKey, ModuleDetail> = {
  nose: {
    key: 'nose',
    name: 'PEN3 电子鼻系统',
    label: '嗅觉感知',
    summary: '10 路金属氧化物传感器阵列，快速捕捉样本挥发性气体。',
    description:
      '电子鼻模块负责采集样本的挥发性有机物响应曲线，适合处理花生、小米、枸杞等样本在气味层面的微弱差异，为后续多模融合提供第一组关键特征。',
    metrics: [
      { label: '传感器阵列', value: '10 路' },
      { label: '采样方式', value: '原位无损' },
      { label: '响应特征', value: 'VOCs 曲线' },
      { label: '检测节奏', value: '秒级' },
    ],
    bullets: [
      '适合现场快检，不依赖破坏性预处理。',
      '对产地差异、贮藏差异具有良好敏感性。',
      '为多模态融合提供稳定的时间序列输入。',
    ],
  },
  spectral: {
    key: 'spectral',
    name: '高光谱成像系统',
    label: '视觉感知',
    summary: '覆盖 380-1038 nm，全频段获取样本表面与内部化学特征。',
    description:
      '高光谱系统通过反射与吸收信息读取样本在不同波段的差异，既能看见外观结构，也能反推出内部化学键和成分变化，是项目中负责“看见微观差异”的核心硬件。',
    metrics: [
      { label: '波长范围', value: '380-1038 nm' },
      { label: '特征波段', value: '520 个' },
      { label: '采集形式', value: '图谱合一' },
      { label: '检测特点', value: '非接触' },
    ],
    bullets: [
      '适合农产品和中药材的外观与内部协同判断。',
      '比单一图像更能反映真实化学差异。',
      '与电子鼻联动后可明显提升识别稳定性。',
    ],
  },
  ifformer: {
    key: 'ifformer',
    name: 'IFFormer 融合网络',
    label: '算法判别',
    summary: '通过公共特征注意力权重，实现气体与光谱的深度融合。',
    description:
      'IFFormer 不是简单把两组特征拼在一起，而是先搜索跨模态的共同重要信息，再进行分类判别。它兼顾轻量化和精度，适合部署在低成本边缘设备上。',
    metrics: [
      { label: '模型参数量', value: '0.24 M' },
      { label: '计算量', value: '5.789 M FLOPs' },
      { label: '核心机制', value: 'CFAW' },
      { label: '部署方向', value: '边缘端' },
    ],
    bullets: [
      '重点解决异构模态之间的信息失衡问题。',
      '在小样本条件下仍保持较高准确率。',
      '兼顾精度与部署成本，适配现场终端。',
    ],
  },
};

const ACCURACY_DATA = [
  { name: '花生', ifformer: 99.02, baseline: 89.5 },
  { name: '小米', ifformer: 98.97, baseline: 88.2 },
  { name: '枸杞', ifformer: 99.07, baseline: 90.1 },
];

const MODEL_SIZE_DATA = [
  { name: 'ResNet-50', params: 25.6 },
  { name: 'MobileNetV2', params: 3.4 },
  { name: 'IFFormer', params: 0.24 },
];

const RESULT_HIGHLIGHTS = [
  { value: '99.02%', label: '七省花生产地溯源准确率' },
  { value: '98.97%', label: '小米产地识别准确率' },
  { value: '99.07%', label: '六大产区枸杞溯源准确率' },
  { value: '5.789M', label: '模型计算量，适合边缘部署' },
];

const APPLICATIONS = [
  {
    title: '枸杞道地鉴别',
    image: '/illustrations/scene-goji-real.png',
    badge: '六大产区',
    text: '针对高附加值农产品和药食同源材料，适合做道地识别、防伪验证和品牌背书。',
    points: ['准确率 99.07%', '支持道地药材与地标产品'],
  },
  {
    title: '小米特色产地识别',
    image: '/illustrations/scene-millet-real.png',
    badge: '八个产区',
    text: '面向小米特色产区场景，结合挥发物与光谱差异，提升不同农场和不同区域样本的判别能力。',
    points: ['准确率 98.97%', '覆盖八个小米特色产区'],
  },
  {
    title: '花生产地溯源',
    image: '/illustrations/scene-peanut-real.png',
    badge: '七省样本',
    text: '围绕贵州铜仁、山东烟台、河南南阳等产区建立识别模型，用于地理标志保护与产地防伪。',
    points: ['跨域溯源准确率 99.02%', '适合产地抽检和流通追溯'],
  },
];

const LANDING_POINTS = [
  {
    title: '产地抽检',
    text: '在合作社、分拣中心和原产地收购环节快速核验来源真实性，降低混货与冒牌风险。',
  },
  {
    title: '入厂快检',
    text: '面向粮食加工、坚果分级和中药材验收场景，为原料分级和批次判别提供辅助依据。',
  },
  {
    title: '仓储巡检',
    text: '在储运阶段对批次稳定性和来源一致性进行复核，便于发现异常样本和流转风险。',
  },
  {
    title: '监管追溯',
    text: '可服务市场抽检、地理标志保护和流通溯源场景，为监管核验提供更高效的技术支撑。',
  },
];

const sectionMotion = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.65, ease: 'easeOut' as const },
};

const renderModuleIcon = (key: ModuleKey, size = 22) => {
  if (key === 'nose') return <Wind size={size} />;
  if (key === 'spectral') return <Eye size={size} />;
  return <Cpu size={size} />;
};

const renderTitleWithCommaBreak = (title: string) => {
  const separator = title.includes('，') ? '，' : title.includes(',') ? ',' : null;

  if (!separator) return title;

  const [first, ...rest] = title.split(separator);
  const second = rest.join(separator).trim();

  if (!second) return title;

  return (
    <>
      <span>{`${first}${separator}`}</span>
      <span className="block">{second}</span>
    </>
  );
};

const SectionHeading = ({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) => (
  <motion.div {...sectionMotion} className="max-w-3xl">
    <p className="mb-4 text-xs font-bold uppercase tracking-[0.38em] text-[var(--forest)]">{eyebrow}</p>
    <h2 className="font-display text-4xl leading-tight text-[var(--ink)] md:text-5xl">{renderTitleWithCommaBreak(title)}</h2>
    <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)] md:text-lg">{description}</p>
  </motion.div>
);

const ModuleModal = ({
  module,
  onClose,
}: {
  module: ModuleDetail | null;
  onClose: () => void;
}) => (
  <AnimatePresence>
    {module ? (
      <motion.div
        className="fixed inset-0 z-[120] flex items-center justify-center px-4 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <button
          type="button"
          aria-label="关闭详情"
          className="absolute inset-0 bg-[rgba(12,24,19,0.72)] backdrop-blur-sm"
          onClick={onClose}
        />
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 24, scale: 0.96 }}
          transition={{ duration: 0.24, ease: 'easeOut' }}
          className="relative z-10 w-full max-w-4xl overflow-hidden rounded-[32px] border border-white/55 bg-[var(--paper)] shadow-[0_40px_120px_rgba(17,42,31,0.28)]"
        >
          <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative overflow-hidden bg-[linear-gradient(155deg,#173b2c_0%,#24513d_58%,#567a55_100%)] p-8 text-white md:p-10">
              <div className="absolute -right-14 top-8 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
              <div className="absolute bottom-0 left-0 h-44 w-44 rounded-full bg-[rgba(247,229,197,0.16)] blur-3xl" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10">
                  {renderModuleIcon(module.key, 28)}
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.32em] text-white/70">模型简介</p>
                <h3 className="mt-3 font-display text-3xl leading-tight">{module.name}</h3>
                <p className="mt-4 text-lg leading-8 text-white/92">{module.summary}</p>
                <p className="mt-4 text-sm leading-7 text-white/75">{module.description}</p>
              </div>

              <div className="relative mt-8 rounded-[26px] border border-white/12 bg-white/8 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/68">核心优势</p>
                <div className="mt-4 space-y-4">
                  {module.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-3 text-sm leading-7 text-white/82">
                      <CheckCircle2 size={18} className="mt-1 shrink-0 text-[#f1d6a9]" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="relative mt-6 grid gap-4 sm:grid-cols-2">
                {module.metrics.slice(0, 2).map((item) => (
                  <div key={item.label} className="rounded-[22px] border border-white/12 bg-white/8 p-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-white/50">{item.label}</p>
                    <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-8 md:p-10">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.32em] text-[var(--forest)]">系统定位</p>
                  <h4 className="mt-3 text-2xl font-semibold text-[var(--ink)]">{module.summary}</h4>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--forest)] transition-transform hover:scale-105"
                >
                  <X size={18} />
                </button>
              </div>
              <div className="mt-8 rounded-[28px] border border-[var(--line)] bg-white p-6">
                <div className="flex items-center gap-3 text-sm font-semibold text-[var(--ink)]">
                  <Layers size={18} className="text-[var(--forest)]" />
                  与整套系统的配合方式
                </div>
                <div className="mt-5 space-y-4">
                  {module.metrics.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center justify-between gap-4 rounded-[20px] bg-[var(--paper)] px-4 py-3"
                    >
                      <span className="text-sm font-semibold text-[var(--muted)]">{item.label}</span>
                      <span className="text-sm font-semibold text-[var(--ink)]">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-3">
                {[
                  { title: '样本侧', text: '保留样本完整性，适配现场采集。', icon: <Microscope size={18} /> },
                  { title: '算法侧', text: '突出跨模态共同重要信息。', icon: <Activity size={18} /> },
                  { title: '部署侧', text: '控制参数量，降低硬件门槛。', icon: <Zap size={18} /> },
                ].map((item) => (
                  <div key={item.title} className="rounded-[22px] border border-[var(--line)] bg-[var(--paper-strong)] p-5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[var(--forest)] shadow-sm">
                      {item.icon}
                    </div>
                    <p className="mt-4 text-sm font-semibold text-[var(--ink)]">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    ) : null}
  </AnimatePresence>
);

const App = () => {
  const [activeModule, setActiveModule] = useState<ModuleKey | null>(null);
  const [predictorOpen, setPredictorOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    product: '花生/坚果',
    message: '',
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!activeModule && !predictorOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [activeModule, predictorOpen]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[var(--page-bg)] text-[var(--ink)]">
      <ModuleModal module={activeModule ? MODULE_DETAILS[activeModule] : null} onClose={() => setActiveModule(null)} />
      <OriginPredictorModal open={predictorOpen} onClose={() => setPredictorOpen(false)} />

      <nav
        className={`fixed inset-x-0 top-0 z-[90] transition-all duration-300 ${
          scrolled
            ? 'border-b border-[rgba(29,78,57,0.08)] bg-[rgba(246,241,232,0.82)] shadow-[0_10px_30px_rgba(34,53,44,0.08)] backdrop-blur-xl'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--forest)] text-white shadow-[0_16px_40px_rgba(31,93,70,0.22)]">
              <Leaf size={24} />
            </div>
            <div>
              <p className="font-display text-2xl leading-none text-[var(--ink)]">深眸识农</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--muted)]">
                Origin Trace System
              </p>
            </div>
          </a>
          <div className="hidden items-center gap-8 lg:flex">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-[var(--muted)] transition-colors hover:text-[var(--forest)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setPredictorOpen(true)}
              className="rounded-full border border-[var(--line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
            >
              产地识别
            </button>
            <a
              href="#contact"
              className="rounded-full bg-[var(--forest)] px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03]"
            >
              提交需求
            </a>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              onClick={() => setPredictorOpen(true)}
              className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold text-[var(--ink)]"
            >
              识别
            </button>
            <a
              href="#contact"
              className="rounded-full border border-[var(--line)] bg-white px-4 py-2 text-sm font-semibold text-[var(--forest)]"
            >
              联系
            </a>
          </div>
        </div>
      </nav>

      <main id="top">
        <section className="relative overflow-hidden px-4 pb-16 pt-28 md:px-6 md:pb-20 md:pt-32">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(106,154,99,0.22),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(195,138,62,0.14),transparent_26%),linear-gradient(180deg,#f6f1e8_0%,#f8f4ec_48%,#f5efe4_100%)]" />
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-[rgba(31,93,70,0.14)] bg-white/80 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-[var(--forest)]">
                <ShieldCheck size={16} />
                农产品产地识别系统
              </div>
              <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.02] text-[var(--ink)] sm:text-6xl lg:text-7xl">
                用气味和光谱
                <br />
                重新定义农产品产地识别
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--muted)] md:text-xl">
                深眸识农面向地理标志农产品与道地药材场景，结合 PEN3 电子鼻、高光谱成像和 IFFormer
                融合网络，把原本依赖经验判断的产地识别，变成可复核、可落地、可部署的无损检测流程。
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#tech"
                  className="inline-flex items-center gap-3 rounded-full bg-[var(--forest)] px-7 py-4 text-base font-semibold text-white shadow-[0_18px_40px_rgba(31,93,70,0.2)] transition-transform hover:scale-[1.02]"
                >
                  查看技术路线
                  <ArrowRight size={18} />
                </a>
                <a
                  href="#results"
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--line-strong)] bg-white px-7 py-4 text-base font-semibold text-[var(--ink)] transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
                >
                  查看结果验证
                  <ChevronRight size={18} />
                </a>
                <button
                  type="button"
                  onClick={() => setPredictorOpen(true)}
                  className="inline-flex items-center gap-3 rounded-full border border-[var(--line-strong)] bg-[var(--paper)] px-7 py-4 text-base font-semibold text-[var(--ink)] transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)]"
                >
                  双模态识别
                  <Cpu size={18} />
                </button>
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {HERO_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-[26px] border border-[rgba(23,59,44,0.08)] bg-white/85 p-5 shadow-[0_18px_38px_rgba(23,59,44,0.05)] backdrop-blur-sm"
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.24em] text-[var(--muted)]">{item.label}</p>
                    <p className="mt-4 text-3xl font-semibold text-[var(--ink)]">{item.value}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 36 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: 0.08 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-[38px] border border-[rgba(17,55,41,0.1)] bg-[linear-gradient(180deg,#183d2d_0%,#21533d_62%,#658053_100%)] p-4 shadow-[0_36px_80px_rgba(22,52,38,0.18)]">
                <img
                  src="/illustrations/hero-agri.svg"
                  alt="深眸识农项目示意图"
                  className="h-full w-full rounded-[28px] object-cover"
                />
              </div>
              <div className="absolute -left-2 bottom-8 rounded-[28px] border border-[rgba(17,55,41,0.08)] bg-[rgba(255,250,241,0.95)] p-5 shadow-[0_22px_50px_rgba(23,44,35,0.16)] backdrop-blur-sm md:-left-8 md:p-6">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--forest)]">实测结果</p>
                <div className="mt-4 flex items-end gap-3">
                  <span className="font-display text-5xl leading-none text-[var(--ink)]">99.02%</span>
                  <span className="pb-1 text-sm font-semibold text-[var(--muted)]">花生产地溯源准确率</span>
                </div>
              </div>
              <div className="absolute right-4 top-6 max-w-[240px] rounded-[24px] border border-white/35 bg-white/82 p-4 shadow-lg backdrop-blur-md md:right-8 md:top-10">
                <p className="text-xs font-bold uppercase tracking-[0.26em] text-[var(--forest)]">系统标签</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {['PEN3 电子鼻', '380-1038nm', 'CFAW 融合', '边缘部署'].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--paper-strong)] px-3 py-2 text-xs font-semibold text-[var(--ink)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="background" className="px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Research Background"
              title="从政策要求到产业痛点，项目切入点很明确"
              description="这不是单纯做一个识别模型，而是围绕农产品追溯、产地防伪和现场快检建立完整的工程化检测链路，覆盖样本采集、特征获取、融合判别与终端部署。"
            />
            <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <motion.div
                {...sectionMotion}
                className="rounded-[34px] bg-[linear-gradient(160deg,#173b2c_0%,#204e3b_52%,#335f49_100%)] p-6 text-white shadow-[0_30px_80px_rgba(21,49,36,0.18)] md:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.32em] text-white/60">为什么值得做</p>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-4xl">
                  {renderTitleWithCommaBreak('让“产地可信”从经验判断，变成一套可复核的数据流程')}
                </h3>
                <p className="mt-6 text-base leading-8 text-white/76">
                  农产品“产地造假”和“以次充好”直接影响品牌价值、消费者信任和食品安全。项目选择无损检测路线，
                  是因为它更接近真实应用：样品不被破坏，结果可以快速返回，设备还能进一步向边缘终端收缩。
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    { label: '核心硬件', value: '电子鼻 + 高光谱' },
                    { label: '目标对象', value: '地标农产品 / 道地药材' },
                    { label: '检测方式', value: '原位、无损、快检' },
                    { label: '输出结果', value: '产地判别与溯源辅助' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                      <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-white/48">{item.label}</p>
                      <p className="mt-3 text-lg font-semibold text-white">{item.value}</p>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-5 md:grid-cols-3">
                {CHALLENGE_CARDS.map((item) => (
                  <motion.article
                    key={item.title}
                    {...sectionMotion}
                    className="flex h-full flex-col rounded-[30px] border border-[var(--line)] bg-white p-6 shadow-[0_22px_48px_rgba(26,45,36,0.06)]"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--paper-strong)] text-[var(--forest)]">
                      <ShieldCheck size={22} />
                    </div>
                    <h3 className="mt-5 text-2xl font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-3 text-base leading-7 text-[var(--muted)]">{item.text}</p>
                    <div className="mt-5 space-y-3 border-t border-[var(--line)] pt-4">
                      {item.points.map((point) => (
                        <div key={point} className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]">
                          <CheckCircle2 size={18} className="mt-1 shrink-0 text-[var(--forest)]" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="tech" className="border-y border-[rgba(29,78,57,0.08)] bg-[rgba(255,252,245,0.72)] px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Technology"
              title="气味 + 光谱 + 融合网络，组成完整技术方案"
              description="系统由电子鼻、高光谱和 IFFormer 融合网络组成，前端负责采集异构特征，后端完成跨模态判别，形成完整的无损检测闭环。"
            />
            <div className="mt-8 grid gap-6 lg:grid-cols-[1.04fr_0.96fr]">
              <motion.div
                {...sectionMotion}
                className="rounded-[34px] border border-[var(--line)] bg-white p-5 shadow-[0_26px_60px_rgba(25,43,34,0.07)] md:p-6"
              >
                <div className="overflow-hidden rounded-[26px] border border-[var(--line)] bg-[var(--paper-strong)]">
                  <img
                    src="/illustrations/workflow-system.svg"
                    alt="深眸识农工作流示意图"
                    className="w-full object-cover"
                  />
                </div>
                <div className="mt-6 grid gap-4 md:grid-cols-2">
                  {WORKFLOW_STEPS.map((item) => (
                    <div key={item.step} className="rounded-[24px] border border-[var(--line)] bg-[var(--paper)] p-5">
                      <div className="flex items-center gap-3">
                        <span className="rounded-full bg-[var(--forest)] px-3 py-1 text-xs font-bold tracking-[0.24em] text-white">
                          {item.step}
                        </span>
                        <p className="text-base font-semibold text-[var(--ink)]">{item.title}</p>
                      </div>
                      <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.text}</p>
                      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{item.detail}</p>
                      <div className="mt-4 rounded-[18px] border border-[var(--line)] bg-white px-4 py-3 text-sm font-semibold text-[var(--forest)]">
                        {item.output}
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="grid gap-5">
                {Object.values(MODULE_DETAILS).map((module) => (
                  <motion.button
                    type="button"
                    key={module.key}
                    {...sectionMotion}
                    onClick={() => setActiveModule(module.key)}
                    className="group rounded-[32px] border border-[var(--line)] bg-white p-6 text-left shadow-[0_20px_46px_rgba(23,42,34,0.06)] transition-transform hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--paper-strong)] text-[var(--forest)]">
                        {renderModuleIcon(module.key, 26)}
                      </div>
                      <span className="rounded-full bg-[var(--paper)] px-3 py-2 text-xs font-bold uppercase tracking-[0.24em] text-[var(--forest)]">
                        {module.label}
                      </span>
                    </div>
                    <h3 className="mt-6 text-2xl font-semibold text-[var(--ink)]">{module.name}</h3>
                    <p className="mt-4 text-base leading-8 text-[var(--muted)]">{module.summary}</p>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {module.metrics.slice(0, 2).map((item) => (
                        <div key={item.label} className="rounded-[22px] bg-[var(--paper)] p-4">
                          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--muted)]">
                            {item.label}
                          </p>
                          <p className="mt-2 text-lg font-semibold text-[var(--ink)]">{item.value}</p>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--forest)]">
                      查看模块细节
                      <ChevronRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </div>
                  </motion.button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="results" className="px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Validation"
              title="准确率和轻量化，不再只能二选一"
              description="结果验证聚焦花生、小米、枸杞三类样本的识别精度，并同步给出模型参数量，说明系统在准确率和部署成本之间取得了平衡。"
            />
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <motion.div
                {...sectionMotion}
                className="rounded-[34px] border border-[var(--line)] bg-white p-6 shadow-[0_22px_54px_rgba(23,42,34,0.06)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-[var(--forest)]">Accuracy</p>
                    <h3 className="mt-3 text-2xl font-semibold text-[var(--ink)]">多品类识别准确率对比</h3>
                  </div>
                  <div className="rounded-full bg-[var(--paper)] px-4 py-2 text-sm font-semibold text-[var(--muted)]">
                    IFFormer vs 常见基线
                  </div>
                </div>
                <div className="mt-7 h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ACCURACY_DATA} barGap={14}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#d9d5c9" />
                      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#5f655f', fontSize: 12 }} />
                      <YAxis
                        domain={[80, 100]}
                        axisLine={false}
                        tickLine={false}
                        tick={{ fill: '#5f655f', fontSize: 12 }}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(33,83,61,0.06)' }}
                        contentStyle={{
                          borderRadius: '18px',
                          border: '1px solid rgba(31,93,70,0.12)',
                          backgroundColor: '#fffaf3',
                          boxShadow: '0 16px 40px rgba(22,45,34,0.12)',
                        }}
                        formatter={(value: number, name: string) => [
                          `${value.toFixed(2)}%`,
                          name === 'ifformer' ? 'IFFormer' : '常见基线',
                        ]}
                      />
                      <Bar dataKey="ifformer" radius={[10, 10, 0, 0]} fill="#1f5d46" />
                      <Bar dataKey="baseline" radius={[10, 10, 0, 0]} fill="#c8bba1" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>

              <motion.div
                {...sectionMotion}
                className="rounded-[34px] border border-[var(--line)] bg-[var(--ink)] p-6 text-white shadow-[0_24px_60px_rgba(20,38,29,0.2)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.28em] text-white/55">Efficiency</p>
                    <h3 className="mt-3 text-2xl font-semibold text-white">参数量压缩到可部署水平</h3>
                  </div>
                  <div className="rounded-full bg-white/8 px-4 py-2 text-sm font-semibold text-white/68">单位：M</div>
                </div>
                <div className="mt-7 h-[300px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={MODEL_SIZE_DATA} layout="vertical" margin={{ left: 10, right: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="rgba(255,255,255,0.08)" />
                      <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: 'rgba(255,255,255,0.58)', fontSize: 12 }} />
                      <YAxis
                        type="category"
                        dataKey="name"
                        axisLine={false}
                        tickLine={false}
                        width={92}
                        tick={{ fill: 'rgba(255,255,255,0.82)', fontSize: 12 }}
                      />
                      <Tooltip
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{
                          borderRadius: '18px',
                          border: '1px solid rgba(255,255,255,0.08)',
                          backgroundColor: '#163728',
                          boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
                        }}
                        formatter={(value: number) => [`${value} M`, '参数量']}
                      />
                      <Bar dataKey="params" radius={[0, 10, 10, 0]} fill="#f1d6a9" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/48">模型定位</p>
                    <p className="mt-3 text-xl font-semibold text-white">轻量化融合网络</p>
                  </div>
                  <div className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/48">适配方向</p>
                    <p className="mt-3 text-xl font-semibold text-white">低成本边缘终端</p>
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-4">
              {RESULT_HIGHLIGHTS.map((item) => (
                <motion.div
                  key={item.label}
                  {...sectionMotion}
                  className="rounded-[28px] border border-[var(--line)] bg-[var(--paper)] p-6"
                >
                  <p className="font-display text-4xl text-[var(--ink)]">{item.value}</p>
                  <p className="mt-4 text-sm leading-7 text-[var(--muted)]">{item.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="applications" className="bg-[rgba(255,252,245,0.88)] px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Applications"
              title="按样本类型组织应用场景，避免泛泛而谈"
              description="系统已覆盖枸杞、小米、花生等典型样本，可服务道地鉴别、入厂快检、仓储抽检和流通追溯等实际业务环节。"
            />
            <div className="mt-8 grid gap-5 lg:grid-cols-3">
              {APPLICATIONS.map((item) => (
                <motion.article
                  key={item.title}
                  {...sectionMotion}
                  className="flex h-full flex-col overflow-hidden rounded-[32px] border border-[var(--line)] bg-white shadow-[0_22px_54px_rgba(23,42,34,0.06)]"
                >
                  <div className="relative border-b border-[var(--line)] bg-[var(--paper-strong)] p-3">
                    <div className="relative aspect-[5/4] overflow-hidden rounded-[22px] bg-[#eadfcd]">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.04]"
                        loading="lazy"
                      />
                    </div>
                    <span className="absolute right-6 top-6 rounded-full bg-[var(--forest)] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-lg">
                      {item.badge}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="text-2xl font-semibold text-[var(--ink)]">{item.title}</h3>
                    <p className="mt-4 text-base leading-7 text-[var(--muted)] md:min-h-[72px]">{item.text}</p>
                    <div className="mt-5 space-y-3 border-t border-[var(--line)] pt-4">
                      {item.points.map((point) => (
                        <div key={point} className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]">
                          <CheckCircle2 size={18} className="mt-1 shrink-0 text-[var(--forest)]" />
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>

            <motion.div
              {...sectionMotion}
              className="mt-6 rounded-[34px] border border-[var(--line)] bg-[var(--ink)] p-6 text-white shadow-[0_26px_70px_rgba(20,38,29,0.2)] md:p-7"
            >
              <div className="grid gap-7 lg:grid-cols-[1.02fr_0.98fr] lg:items-start">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/55">Deployment Targets</p>
                  <h3 className="mt-4 font-display text-3xl md:text-4xl">系统可直接进入产地、仓储、流通与监管环节</h3>
                  <p className="mt-5 text-base leading-8 text-white/72">
                    当前系统并不是停留在算法验证层面，而是围绕真实业务流程设计检测链路。前端采集设备负责快速获取样本气味与光谱特征，
                    后端模型完成跨模态判别，因此既能满足来源识别需求，也具备向现场终端迁移的条件。
                  </p>
                  <p className="mt-4 text-base leading-8 text-white/72">
                    从落地顺序看，系统更适合先进入样本集中、检测频繁、来源管理要求高的场景，再逐步向企业端和监管端扩展。
                    这样既能体现无损快检优势，也便于形成稳定的数据闭环。
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {LANDING_POINTS.map((item) => (
                    <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-5">
                      <p className="text-base font-semibold text-white">{item.title}</p>
                      <p className="mt-3 text-sm leading-7 text-white/72">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="px-4 py-16 md:px-6 md:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="grid overflow-hidden rounded-[38px] border border-[var(--line)] bg-white shadow-[0_28px_70px_rgba(23,42,34,0.08)] lg:grid-cols-[0.88fr_1.12fr]">
              <div className="relative overflow-hidden bg-[linear-gradient(160deg,#183d2d_0%,#27553f_52%,#6f8451_100%)] p-6 text-white md:p-8">
                <div className="absolute -left-10 top-0 h-40 w-40 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute bottom-0 right-0 h-48 w-48 rounded-full bg-[rgba(247,229,197,0.18)] blur-3xl" />
                <div className="relative">
                  <p className="text-xs font-bold uppercase tracking-[0.32em] text-white/60">Deployment</p>
                  <h2 className="mt-4 font-display text-4xl leading-tight">围绕真实业务场景收集部署需求与应用条件</h2>
                  <p className="mt-6 max-w-md text-base leading-8 text-white/78">
                    可围绕检测对象、部署环境、精度要求和终端形态收集需求，用于后续方案对接、设备适配与系统落地。
                  </p>
                </div>
                <div className="relative mt-8 grid gap-4">
                  {[
                    { title: '检测链路完整', text: '从样本进入检测位到跨模态判别输出，系统具备完整的无损识别流程。', icon: <BarChart3 size={18} /> },
                    { title: '多模数据协同', text: '电子鼻与高光谱协同工作，兼顾挥发物差异和光谱结构差异。', icon: <Database size={18} /> },
                    { title: '部署路径清晰', text: '模型参数量可控，适合向低成本边缘终端和现场快检设备迁移。', icon: <Globe size={18} /> },
                  ].map((item) => (
                    <div key={item.title} className="rounded-[24px] border border-white/10 bg-white/6 p-5">
                      <div className="flex items-center gap-3 text-sm font-semibold text-white">
                        {item.icon}
                        {item.title}
                      </div>
                      <p className="mt-3 text-sm leading-7 text-white/70">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 md:p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-[var(--paper-strong)] text-[var(--forest)]">
                      <CheckCircle2 size={40} />
                    </div>
                    <h3 className="mt-6 text-3xl font-semibold text-[var(--ink)]">部署需求已记录</h3>
                    <p className="mt-4 max-w-md text-base leading-8 text-[var(--muted)]">
                      当前提交通路已正常响应，你可以继续补充检测对象、部署环境、终端形态和精度要求。
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-8 rounded-full border border-[var(--line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--forest)]"
                    >
                      返回表单
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.32em] text-[var(--forest)]">Requirement Form</p>
                      <h3 className="mt-4 text-3xl font-semibold text-[var(--ink)]">提交部署需求 / 留下应用场景</h3>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2">
                      <label className="block">
                        <span className="text-sm font-semibold text-[var(--ink)]">姓名</span>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                          placeholder="请输入联系人姓名"
                          className="mt-3 w-full rounded-[22px] border border-[var(--line)] bg-[var(--paper)] px-5 py-4 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--forest)]"
                        />
                      </label>
                      <label className="block">
                        <span className="text-sm font-semibold text-[var(--ink)]">单位 / 团队</span>
                        <input
                          type="text"
                          value={formData.organization}
                          onChange={(event) => setFormData({ ...formData, organization: event.target.value })}
                          placeholder="例如学院、实验室或企业名称"
                          className="mt-3 w-full rounded-[22px] border border-[var(--line)] bg-[var(--paper)] px-5 py-4 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--forest)]"
                        />
                      </label>
                    </div>
                    <label className="block">
                      <span className="text-sm font-semibold text-[var(--ink)]">关注对象</span>
                      <select
                        value={formData.product}
                        onChange={(event) => setFormData({ ...formData, product: event.target.value })}
                        className="mt-3 w-full rounded-[22px] border border-[var(--line)] bg-[var(--paper)] px-5 py-4 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--forest)]"
                      >
                        <option>花生/坚果</option>
                        <option>小米/杂粮</option>
                        <option>枸杞/药食同源</option>
                        <option>其他地标农产品</option>
                      </select>
                    </label>
                    <label className="block">
                      <span className="text-sm font-semibold text-[var(--ink)]">需求说明</span>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                        placeholder="例如：用于产地抽检、入厂分级、仓储巡检、流通追溯或边缘端部署。"
                        className="mt-3 w-full resize-none rounded-[22px] border border-[var(--line)] bg-[var(--paper)] px-5 py-4 text-base leading-7 text-[var(--ink)] outline-none transition-colors focus:border-[var(--forest)]"
                      />
                    </label>
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[var(--forest)] px-7 py-4 text-base font-semibold text-white shadow-[0_18px_36px_rgba(31,93,70,0.18)] transition-transform hover:scale-[1.01]"
                    >
                      提交部署需求
                      <Send size={18} />
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[rgba(29,78,57,0.08)] bg-[rgba(255,252,245,0.9)] px-4 py-10 md:px-6">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-2xl text-[var(--ink)]">深眸识农</p>
            <p className="mt-2 text-sm text-[var(--muted)]">面向农产品产地溯源的多模态无损识别系统</p>
          </div>
          <div className="flex flex-wrap gap-3 text-sm text-[var(--muted)]">
            <span className="rounded-full bg-white px-4 py-2">PEN3 电子鼻</span>
            <span className="rounded-full bg-white px-4 py-2">高光谱成像</span>
            <span className="rounded-full bg-white px-4 py-2">IFFormer</span>
          </div>
        </div>
      </footer>

      <motion.button
        type="button"
        aria-label="回到顶部"
        className="fixed bottom-6 right-6 z-[80] flex h-14 w-14 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--forest)] shadow-[0_18px_40px_rgba(24,43,34,0.12)]"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.94 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <ChevronRight size={20} className="-rotate-90" />
      </motion.button>
    </div>
  );
};

export default App;
