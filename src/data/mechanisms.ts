// The studies, in the order an intelligent service passes through them: see the links,
// place the task, run the inference, close the loop. `train` is collaborative work on
// training that sits beside that path. A paper's `mechanism` field names one of these.
// To add a study, add one line to each list; the research page and the chart on the
// home page follow.
export const mechanismKeys = ['sense', 'offload', 'infer', 'control', 'train'] as const;

export const mechanisms = [
  { key: 'sense', name: { en: 'See clearly', zh: '看得清' }, q: { en: 'Which channel knowledge is worth the cost of keeping fresh?', zh: '哪些信道知识值得花代价去维护？' } },
  { key: 'offload', name: { en: 'Offload accurately', zh: '分得准' }, q: { en: 'Send bursty, heterogeneous tasks to the device, the UAV or the satellite?', zh: '异构突发任务交给终端、无人机还是卫星？' } },
  { key: 'infer', name: { en: 'Infer fast', zh: '算得快' }, q: { en: 'Infer on the UAV or the LEO satellite? How much token compression is fast yet good?', zh: '在 UAV 还是 LEO 上推理？Token 压缩多少又快又好？' } },
  { key: 'control', name: { en: 'Close the loop', zh: '管得住' }, q: { en: 'Turn semantic intent into numerical control, and learn from what happens.', zh: '把语义意图变成数值控制，并且闭环运行。' } },
  { key: 'train', name: { en: 'Train efficiently', zh: '训得出' }, q: { en: 'Weak devices, scattered data: how to co-train models?', zh: '终端算力弱、数据分散，模型如何协同训练与更新？' } },
] as const;

// The steps of the service path, as the research page draws them.
export const pathKeys = ['sense', 'offload', 'infer', 'control'] as const;
