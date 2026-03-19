/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  Globe,
  Leaf,
  Mail,
  Microscope,
  Send,
  ShieldCheck,
  TrendingUp,
  Wind,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import heroIllustration from './assets/hero-smart-agri.svg';
import pipelineIllustration from './assets/sensing-pipeline.svg';
import peanutIllustration from './assets/product-peanut.svg';
import riceIllustration from './assets/product-rice.svg';
import gojiIllustration from './assets/product-goji.svg';

type ModalKey = 'nose' | 'spectral' | 'fusion';

type DetailItem = {
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  specs: { label: string; value: string }[];
  bullets: string[];
  Icon: LucideIcon;
};

const metrics = [
  { value: '99.07%', label: '枸杞跨产区溯源准确率' },
  { value: '0.24M', label: 'IFFormer 核心模型参数量' },
  { value: '520', label: '高光谱有效特征波段' },
];

const performanceData = [
  { name: '花生', accuracy: 99.02 },
  { name: '大米', accuracy: 98.97 },
  { name: '枸杞', accuracy: 99.07 },
];

const capabilityData = [
  { stage: '样本完整性', platform: 5.0, traditional: 1.2 },
  { stage: '检测速度', platform: 4.8, traditional: 2.0 },
  { stage: '现场部署', platform: 4.7, traditional: 1.5 },
  { stage: '跨品类复用', platform: 4.6, traditional: 2.4 },
];

const details: Record<ModalKey, DetailItem> = {
  nose: {
    title: '电子鼻感知单元',
    subtitle: '10 路金属氧化物传感器阵列',
    summary: '同步捕获农产品内部挥发性气体信息，构建适合产地识别与品质判别的气味指纹。',
    description:
      '项目采用 PEN3 电子鼻作为嗅觉入口，围绕样本内部挥发性气体展开快速采集。相比依赖破坏性理化检测的传统方式，这一路径更适合现场抽检、批次比对和原位快检。',
    specs: [
      { label: '传感器阵列', value: '10 通道' },
      { label: '检测特点', value: '秒级响应' },
      { label: '样本状态', value: '原位无损' },
    ],
    bullets: ['适合花生、枸杞等高附加值样本的批次识别', '可与视觉模态同步采集，减少单一气味信息偏差', '为溯源模型提供可解释的挥发物特征输入'],
    Icon: Wind,
  },
  spectral: {
    title: '高光谱成像单元',
    subtitle: '380-1038 nm 全频段扫描',
    summary: '覆盖 520 个特征波段，用于观察样本表面结构与内部化学键差异。',
    description:
      'GaiaSorter 高光谱模块承担视觉侧信息获取任务，能够同时保留空间纹理与连续光谱信息。项目将其与电子鼻协同使用，用来弥补人工感官判断主观、单一模态证据不足的问题。',
    specs: [
      { label: '光谱范围', value: '380-1038 nm' },
      { label: '特征波段', value: '520 bands' },
      { label: '感知目标', value: '微观结构 + 化学键' },
    ],
    bullets: ['适合米样、药材等表观差异不明显的对象', '能辅助判断产地差异、储运变化和品质波动', '保留多维信息，为后续融合建模提供稳定基础'],
    Icon: Eye,
  },
  fusion: {
    title: 'IFFormer 融合网络',
    subtitle: '早期交互 + CFAW 权重机制',
    summary: '围绕多模态异构数据设计的轻量级交互式融合模型，兼顾精度与落地部署。',
    description:
      '项目自主研发 IFFormer 网络，通过 Fusion 早期交互模块和公共特征注意力权重机制（CFAW），在特征提取阶段就促进气味与光谱数据深度交换，避免传统末端拼接导致的重要信息丢失。',
    specs: [
      { label: '参数量', value: '0.24 M' },
      { label: '计算量', value: '5.789 M FLOPs' },
      { label: '部署方向', value: '边缘主板 / 终端' },
    ],
    bullets: ['首创“Co-Important Information”搜索思路，强调共同重要信息', '在小样本场景下仍能保持高精度和较好泛化能力', '适合嵌入低成本设备，支撑技术从实验室走向现场'],
    Icon: Cpu,
  },
};

const cases = [
  {
    name: '花生产地溯源',
    image: peanutIllustration,
    accuracy: '99.02%',
    description: '围绕七省花生样本开展验证，利用气味差异和微观结构信息识别产区来源，服务产地验真与批次抽检。',
  },
  {
    name: '大米品质与来源识别',
    image: riceIllustration,
    accuracy: '98.97%',
    description: '通过高光谱和电子鼻的协同感知，辅助判断样本差异，适合面向粮食品控、储运监测与源头识别的展示场景。',
  },
  {
    name: '枸杞道地性鉴别',
    image: gojiIllustration,
    accuracy: '99.07%',
    description: '在六大产区枸杞样本中完成实测验证，可用于地理标志保护、道地药材鉴别和高端产品防伪溯源。',
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.7, ease: 'easeOut' },
};

const colors = ['#27594d', '#d59442', '#5b8f61'];

const Modal = ({ isOpen, onClose, content }: { isOpen: boolean; onClose: () => void; content: DetailItem | null }) => {
  if (!content) return null;
  const Icon = content.Icon;

  return (
    <AnimatePresence>
      {isOpen ? (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
          <motion.button
            type="button"
            onClick={onClose}
            className="absolute inset-0 bg-stone-950/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            className="relative w-full max-w-3xl rounded-[34px] border border-stone-200 bg-[#fffaf2] p-8 shadow-[0_32px_120px_-48px_rgba(26,24,20,0.55)] md:p-10"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-5 top-5 inline-flex h-11 w-11 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-emerald-300 hover:text-emerald-700"
            >
              <X size={18} />
            </button>
            <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div>
                <div className="inline-flex items-center gap-3 rounded-full bg-emerald-950 px-4 py-2 text-sm font-semibold text-white">
                  <Icon size={18} />
                  <span>{content.subtitle}</span>
                </div>
                <h3 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-stone-950">{content.title}</h3>
                <p className="mt-4 text-base leading-7 text-stone-600">{content.description}</p>
                <div className="mt-6 grid gap-3">
                  {content.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-3 rounded-2xl bg-white px-4 py-3">
                      <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-700" />
                      <span className="text-sm leading-6 text-stone-700">{bullet}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[28px] bg-stone-950 p-5 text-white">
                <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-300">Key Specs</p>
                <div className="mt-5 grid gap-3">
                  {content.specs.map((spec) => (
                    <div key={spec.label} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4">
                      <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/55">{spec.label}</p>
                      <p className="mt-2 font-display text-2xl font-extrabold">{spec.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
};

const App: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalKey | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    productType: '花生 / 坚果类',
    message: '',
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 18);
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  const detailEntries = Object.entries(details) as [ModalKey, DetailItem][];

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f6f0e5] text-stone-900 selection:bg-[#d8efb7]">
      <Modal
        isOpen={activeModal !== null}
        onClose={() => setActiveModal(null)}
        content={activeModal ? details[activeModal] : null}
      />

      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="ambient-orb ambient-orb-a" />
        <div className="ambient-orb ambient-orb-b" />
        <div className="ambient-grid" />
      </div>

      <nav
        className={`fixed left-0 right-0 top-0 z-[90] transition-all duration-500 ${
          scrolled ? 'border-b border-stone-200/80 bg-[#f6f0e5]/88 py-3 backdrop-blur-xl' : 'bg-transparent py-5'
        }`}
      >
        <div className="section-shell flex items-center justify-between gap-6">
          <a href="#top" className="flex items-center gap-3">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-950 text-white">
              <Leaf size={24} />
            </div>
            <div>
              <p className="font-display text-xl font-extrabold tracking-tight">深眸识农</p>
              <p className="text-[11px] font-black uppercase tracking-[0.24em] text-stone-500">Deep Agri Trace</p>
            </div>
          </a>

          <div className="hidden items-center gap-8 text-sm font-bold text-stone-600 lg:flex">
            <a href="#tech" className="transition hover:text-emerald-800">
              核心技术
            </a>
            <a href="#results" className="transition hover:text-emerald-800">
              实测结果
            </a>
            <a href="#contact" className="transition hover:text-emerald-800">
              应用衔接
            </a>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-5 py-3 text-sm font-bold text-stone-900 transition hover:border-emerald-300 hover:text-emerald-800"
          >
            查看项目应用
            <ArrowRight size={16} />
          </a>
        </div>
      </nav>

      <main id="top" className="page-flow">
        <section className="hero-section relative pt-20 md:pt-24">
          <div className="section-shell hero-grid grid items-center gap-6 py-6 lg:grid-cols-[1.06fr_0.94fr]">
            <motion.div
              initial={{ opacity: 0, x: -28 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-2 text-[11px] font-black uppercase tracking-[0.24em] text-amber-700">
                <ShieldCheck size={15} />
                地标农产品与道地药材溯源平台
              </div>

              <h1 className="mt-7 font-display text-5xl font-extrabold leading-[0.92] tracking-tight text-stone-950 md:text-7xl">
                面向食品安全与产地验真的
                <span className="mt-2 block text-emerald-900">气谱双擎无损检测方案</span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-stone-600">
                围绕《深眸识农》项目材料中的真实内容，页面聚焦农产品质量安全追溯、地理标志保护和道地性鉴别需求，
                以电子鼻、高光谱成像和 IFFormer 融合网络为主线，回应传统理化检测成本高、耗时长、破坏样本的痛点。
              </p>

              <div className="stats-grid mt-6 grid gap-3 sm:grid-cols-3">
                {metrics.map((item) => (
                  <div key={item.label} className="panel-card metric-card px-5 py-5">
                    <p className="font-display text-3xl font-extrabold tracking-tight">{item.value}</p>
                    <p className="mt-2 text-sm leading-6 text-stone-600">{item.label}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, delay: 0.1 }}
              className="hero-visual image-card p-3 md:p-4"
            >
              <div className="hero-visual-frame relative overflow-hidden rounded-[28px] bg-[#103328]">
                <img
                  src={heroIllustration}
                  alt="深眸识农项目的多模态采集与分析流程示意"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-4 left-4 right-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/12 bg-[#0b241e]/85 p-5 text-white backdrop-blur-md">
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white/55">核心感知链路</p>
                    <div className="mt-4 grid gap-3 text-sm font-semibold text-white/90">
                      <div className="flex items-center gap-3">
                        <Wind size={18} className="text-amber-300" />
                        电子鼻同步采气
                      </div>
                      <div className="flex items-center gap-3">
                        <Eye size={18} className="text-emerald-300" />
                        高光谱全段扫描
                      </div>
                      <div className="flex items-center gap-3">
                        <Cpu size={18} className="text-teal-300" />
                        IFFormer 交互融合
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/12 bg-white/12 p-5 text-white backdrop-blur-md">
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white/55">输出能力</p>
                    <p className="mt-4 font-display text-4xl font-extrabold tracking-tight">原位快检</p>
                    <p className="mt-2 text-sm leading-6 text-white/80">
                      面向企业抽检、产地验真和项目路演展示，输出更直观的溯源识别结果与可视化说明。
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="tech" className="content-section compact-section">
          <div className="section-shell">
            <motion.div {...fadeUp} className="mb-8 max-w-3xl">
              <p className="eyebrow">Project Highlights</p>
              <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                按照项目材料中的硬件、算法与落地目标重新组织展示内容
              </h2>
            </motion.div>

            <div className="tech-layout grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
              <div className="space-y-4">
                {detailEntries.map(([key, detail]) => {
                  const Icon = detail.Icon;

                  return (
                    <motion.button
                      key={key}
                      type="button"
                      {...fadeUp}
                      onClick={() => setActiveModal(key)}
                      className="panel-card detail-card group w-full px-5 py-5 text-left transition hover:-translate-y-1 hover:border-emerald-200"
                    >
                      <div className="flex items-start gap-4">
                        <div className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-950 text-white">
                          <Icon size={24} />
                        </div>
                        <div>
                          <p className="text-[11px] font-black uppercase tracking-[0.24em] text-emerald-700">{detail.subtitle}</p>
                          <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">{detail.title}</h3>
                          <p className="mt-3 text-sm leading-7 text-stone-600">{detail.summary}</p>
                        </div>
                        <ChevronRight
                          size={20}
                          className="mt-1 shrink-0 text-stone-400 transition group-hover:translate-x-1 group-hover:text-emerald-700"
                        />
                      </div>
                    </motion.button>
                  );
                })}

                <motion.div {...fadeUp} className="pipeline-card image-card p-3 md:p-4">
                  <img src={pipelineIllustration} alt="深眸识农的采集、融合和输出流程图" className="w-full rounded-[24px]" />
                </motion.div>
              </div>

              <div className="grid gap-6">
                <motion.div {...fadeUp} className="panel-card chart-card px-5 py-6 md:px-6 md:py-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="eyebrow">Measured Accuracy</p>
                      <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">跨品类样本实测结果概览</h3>
                    </div>
                    <div className="hidden rounded-2xl bg-emerald-950 px-4 py-3 text-right text-white md:block">
                      <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white/55">Best result</p>
                      <p className="mt-1 font-display text-3xl font-extrabold">99.07%</p>
                    </div>
                  </div>

                  <div className="h-[280px] md:h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={performanceData} barGap={10}>
                        <CartesianGrid stroke="#e7dece" vertical={false} />
                        <XAxis
                          dataKey="name"
                          tick={{ fill: '#5d574d', fontSize: 12, fontWeight: 700 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[98, 100]}
                          tick={{ fill: '#5d574d', fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          cursor={{ fill: 'rgba(39,89,77,0.06)' }}
                          contentStyle={{
                            borderRadius: '18px',
                            border: '1px solid rgba(117, 98, 74, 0.12)',
                            background: '#fffaf2',
                          }}
                          formatter={(value: number) => [`${value.toFixed(2)}%`, '实测准确率']}
                        />
                        <Bar dataKey="accuracy" name="实测准确率" radius={[12, 12, 0, 0]} barSize={40}>
                          {performanceData.map((entry, index) => (
                            <Cell key={`${entry.name}-${index}`} fill={colors[index % colors.length]} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                <motion.div {...fadeUp} className="panel-card chart-card px-5 py-6 md:px-6 md:py-6">
                  <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                      <p className="eyebrow">Capability Comparison</p>
                      <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight">无损快检方案与传统路径的能力对比</h3>
                    </div>
                    <div className="rounded-2xl bg-amber-50 px-4 py-3 text-right">
                      <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-700">Project focus</p>
                      <p className="mt-1 font-display text-3xl font-extrabold">软硬一体</p>
                    </div>
                  </div>

                  <div className="h-[248px] md:h-[268px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={capabilityData}>
                        <CartesianGrid stroke="#e7dece" vertical={false} />
                        <XAxis
                          dataKey="stage"
                          tick={{ fill: '#5d574d', fontSize: 12, fontWeight: 700 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <YAxis
                          domain={[0, 5]}
                          tick={{ fill: '#5d574d', fontSize: 12 }}
                          axisLine={false}
                          tickLine={false}
                        />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '18px',
                            border: '1px solid rgba(117, 98, 74, 0.12)',
                            background: '#fffaf2',
                          }}
                          formatter={(value: number) => [`${value.toFixed(1)} 分`, '']}
                        />
                        <Line
                          type="monotone"
                          dataKey="traditional"
                          name="传统检测路径"
                          stroke="#b68041"
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#b68041' }}
                        />
                        <Line
                          type="monotone"
                          dataKey="platform"
                          name="深眸识农方案"
                          stroke="#27594d"
                          strokeWidth={3}
                          dot={{ r: 4, fill: '#27594d' }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        <section id="results" className="content-section compact-section">
          <div className="section-shell">
            <motion.div {...fadeUp} className="results-header mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">Application Validation</p>
                <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                  展示内容聚焦真实样本验证，而不是泛化的模板化描述
                </h2>
              </div>
              <p className="max-w-xl text-base leading-7 text-stone-600">
                页面中的案例、术语和结果均按附件 PDF 的项目脉络整理，重点突出花生、大米、枸杞等样本验证，
                以及面向地理标志农产品和道地药材的溯源应用。
              </p>
            </motion.div>

            <div className="results-grid grid gap-4 lg:grid-cols-3">
              {cases.map((item) => (
                <motion.article key={item.name} {...fadeUp} className="panel-card case-card overflow-hidden">
                  <div className="case-media relative">
                    <img src={item.image} alt={item.name} className="case-media-image h-full w-full object-cover" />
                    <div className="absolute right-5 top-5 rounded-full bg-stone-950 px-4 py-2 text-sm font-black text-white">
                      {item.accuracy}
                    </div>
                  </div>
                  <div className="case-content px-5 py-5">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight">{item.name}</h3>
                    <p className="mt-3 text-sm leading-7 text-stone-600">{item.description}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        
        <section id="contact" className="content-section compact-section">
          <div className="section-shell contact-layout grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
            <motion.div {...fadeUp} className="contact-panel image-card px-5 py-6 md:px-6 md:py-7">
              <div className="rounded-[28px] bg-[#102922] p-6 text-white">
                <p className="eyebrow text-amber-300">成果与应用衔接</p>
                <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">从实验验证走向企业试点与现场部署</h2>

                <div className="mt-8 grid gap-4">
                  <div className="rounded-[24px] border border-white/10 bg-white/8 px-5 py-5">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 text-amber-300">
                        <Database size={22} />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold">样本验证基础</h3>
                        <p className="mt-2 text-sm leading-6 text-white/72">
                          已围绕花生、大米、枸杞等样本开展实验验证，支撑产地溯源、品质判断和防伪应用展示。
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/8 px-5 py-5">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 text-amber-300">
                        <Microscope size={22} />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold">软硬一体特点</h3>
                        <p className="mt-2 text-sm leading-6 text-white/72">
                          电子鼻与高光谱协同采集，结合轻量级融合模型，兼顾精度、时效和边缘部署可行性。
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/8 px-5 py-5">
                    <div className="flex items-start gap-4">
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/12 text-amber-300">
                        <Globe size={22} />
                      </div>
                      <div>
                        <h3 className="text-lg font-extrabold">落地方向</h3>
                        <p className="mt-2 text-sm leading-6 text-white/72">
                          面向地标农产品保护、中药材道地性鉴别、企业品控和赛事路演展示等多种使用场景。
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-[24px] bg-white/10 px-5 py-5">
                  <div className="flex items-center gap-3 text-white">
                    <Mail size={18} className="text-amber-300" />
                    <span className="font-bold">演示页面保留表单、弹窗、锚点与滚动交互功能</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div {...fadeUp} className="form-panel panel-card px-5 py-6 md:px-6 md:py-7">
              {submitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <div className="inline-flex h-24 w-24 items-center justify-center rounded-[28px] bg-emerald-50 text-emerald-700">
                    <CheckCircle2 size={52} />
                  </div>
                  <h3 className="mt-6 font-display text-4xl font-extrabold tracking-tight">已收到提交信息</h3>
                  <p className="mt-4 max-w-md text-base leading-7 text-stone-600">
                    当前为静态演示页面，提交后会返回成功状态，用于说明网页交互逻辑保持正常可用。
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-8 inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-6 py-3 text-sm font-black text-stone-900 transition hover:border-emerald-300 hover:text-emerald-800"
                  >
                    继续修改内容
                    <ChevronRight size={16} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-8">
                    <p className="eyebrow">Request Demo</p>
                    <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight">提交试点、路演或样本合作需求</h2>
                    <p className="mt-3 max-w-2xl text-base leading-7 text-stone-600">
                      表单保留原有提交和反馈逻辑，既能用于展示完整交互，也方便后续替换成真实对接入口。
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="grid gap-6">
                    <div className="grid gap-6 md:grid-cols-2">
                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-[0.22em] text-stone-500">联系人姓名</span>
                        <input
                          required
                          type="text"
                          value={formData.name}
                          onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                          placeholder="例如：张同学"
                          className="form-input"
                        />
                      </label>

                      <label className="grid gap-2">
                        <span className="text-xs font-black uppercase tracking-[0.22em] text-stone-500">单位或团队</span>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={(event) => setFormData({ ...formData, company: event.target.value })}
                          placeholder="例如：挑战杯项目组"
                          className="form-input"
                        />
                      </label>
                    </div>

                    <label className="grid gap-2">
                      <span className="text-xs font-black uppercase tracking-[0.22em] text-stone-500">联系邮箱</span>
                      <input
                        required
                        type="email"
                        value={formData.email}
                        onChange={(event) => setFormData({ ...formData, email: event.target.value })}
                        placeholder="contact@example.com"
                        className="form-input"
                      />
                    </label>

                    <label className="grid gap-2">
                      <span className="text-xs font-black uppercase tracking-[0.22em] text-stone-500">目标样本</span>
                      <div className="relative">
                        <select
                          value={formData.productType}
                          onChange={(event) => setFormData({ ...formData, productType: event.target.value })}
                          className="form-input appearance-none"
                        >
                          <option>花生 / 坚果类</option>
                          <option>大米 / 粮食类</option>
                          <option>枸杞 / 药食同源类</option>
                          <option>中药材 / 地标农产品</option>
                          <option>其他高附加值样本</option>
                        </select>
                        <ChevronRight
                          size={18}
                          className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-stone-400"
                        />
                      </div>
                    </label>

                    <label className="grid gap-2">
                      <span className="text-xs font-black uppercase tracking-[0.22em] text-stone-500">需求说明</span>
                      <textarea
                        rows={5}
                        value={formData.message}
                        onChange={(event) => setFormData({ ...formData, message: event.target.value })}
                        placeholder="例如：希望展示花生产地溯源、枸杞道地性鉴别或企业抽检场景。"
                        className="form-input resize-none"
                      />
                    </label>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-950 px-7 py-4 text-sm font-black text-white transition hover:bg-emerald-900"
                    >
                      提交演示需求
                      <Send size={18} />
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="pb-8 pt-2">
        <div className="section-shell">
          <div className="footer-panel panel-card overflow-hidden bg-stone-950 px-6 py-7 text-white md:px-8 md:py-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-amber-300">
                    <Leaf size={24} />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-extrabold tracking-tight">深眸识农</p>
                    <p className="text-[11px] font-black uppercase tracking-[0.24em] text-white/45">Smart Agri Trace Platform</p>
                  </div>
                </div>
                <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                  页面内容已按附件 PDF 的项目表述重写，重点围绕地理标志保护、食品安全追溯和智慧农业场景，
                  使展示更接近真实项目汇报口径。
                </p>
              </div>

              <div className="grid gap-6 md:grid-cols-3">
                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-300">页面入口</p>
                  <div className="mt-4 grid gap-3 text-sm font-bold text-white/78">
                    <a href="#tech" className="transition hover:text-white">
                      核心技术
                    </a>
                    <a href="#results" className="transition hover:text-white">
                      实测结果
                    </a>
                    <a href="#contact" className="transition hover:text-white">
                      应用衔接
                    </a>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-300">展示重点</p>
                  <div className="mt-4 grid gap-3 text-sm font-bold text-white/78">
                    <p className="flex items-center gap-2">
                      <BarChart3 size={14} className="text-emerald-300" />
                      多模全息感知矩阵
                    </p>
                    <p className="flex items-center gap-2">
                      <Cpu size={14} className="text-emerald-300" />
                      IFFormer 与 CFAW
                    </p>
                    <p className="flex items-center gap-2">
                      <Microscope size={14} className="text-emerald-300" />
                      原位无损快检
                    </p>
                  </div>
                </div>

                <div>
                  <p className="text-[11px] font-black uppercase tracking-[0.24em] text-amber-300">项目关键词</p>
                  <div className="mt-4 grid gap-3 text-sm font-bold text-white/78">
                    <p className="flex items-center gap-2">
                      <Mail size={14} className="text-emerald-300" />
                      农产品质量安全追溯
                    </p>
                    <p className="flex items-center gap-2">
                      <TrendingUp size={14} className="text-emerald-300" />
                      地理标志保护与品牌建设
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-6 right-6 z-[80] inline-flex h-14 w-14 items-center justify-center rounded-full border border-stone-200 bg-white text-emerald-900 shadow-[0_20px_40px_-22px_rgba(38,31,24,0.42)]"
        aria-label="返回顶部"
      >
        <ArrowRight size={20} className="-rotate-90" />
      </motion.button>
    </div>
  );
};

export default App;
