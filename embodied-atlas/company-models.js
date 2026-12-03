(() => {
  const collection = '企业模型';
  const existing = new Set([
    'pi05','pi06-recap','groot-2','cosmos-policy','dreamzero','sonic','dreamgen',
    'gr-1','gr-rl','gigabrain-05m','lingbot-va','lingbot-vla','gemini-robotics-15',
    'gemini-robotics-25','rt-2','v-jepa-2-ac','being-h08','zap'
  ]);
  for (const paper of window.PAPERS) {
    if (existing.has(paper.id)) paper.sources = [...new Set([...(paper.sources || []), collection])];
  }
  window.registerCompanyModels = rows => {
    for (const {paper, reading, institution, publication, tasks} of rows) {
      paper.sources = [...new Set([...(paper.sources || []), collection])];
      window.PAPERS.push(paper);
      window.INSTITUTIONS[paper.id] = institution;
      window.PUBLICATIONS[paper.id] = publication;
      window.WORK_TASKS[paper.id] = tasks || [];
      if (window.READINGS) window.READINGS[paper.id] = reading;
    }
  };
})();
