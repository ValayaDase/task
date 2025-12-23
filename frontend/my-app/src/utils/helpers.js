export const formatDate = (date) =>
  new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

export const formatDateForInput = (date) =>
  new Date(date).toISOString().split('T')[0];

export const getLevelColor = (level) => {
  const map = {
    Beginner: 'bg-emerald-500/20 text-emerald-300',
    Intermediate: 'bg-amber-500/20 text-amber-300',
    Advanced: 'bg-rose-500/20 text-rose-300'
  };
  return map[level] || 'bg-slate-500/20 text-slate-300';
};

export const getStatusColor = (status) => {
  const map = {
    scheduled: 'bg-sky-500/20 text-sky-300',
    completed: 'bg-emerald-500/20 text-emerald-300',
    cancelled: 'bg-rose-500/20 text-rose-300'
  };
  return map[status] || 'bg-slate-500/20 text-slate-300';
};

export const isPastDate = (date) => new Date(date) < new Date();
