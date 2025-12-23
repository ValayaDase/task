import { FaEdit, FaPlus, FaTrash } from 'react-icons/fa';
import { getLevelColor } from '../utils/helpers';

const CourseCard = ({ course, onEdit, onDelete, onAddLecture }) => {
  return (
    <div className="bg-slate-950/85 rounded-2xl card-hover p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-cyan-400 text-slate-950 flex items-center justify-center text-sm font-bold">
            {course.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-50 line-clamp-1">
              {course.name}
            </div>
            <div className="text-[11px] text-slate-400">
              by {course.createdBy?.name || 'Admin'}
            </div>
          </div>
        </div>
        <span className={`badge ${getLevelColor(course.level)}`}>
          {course.level}
        </span>
      </div>

      <p className="text-[11px] text-slate-300 line-clamp-3">
        {course.description}
      </p>

      <div className="flex gap-2 pt-1">
        <button
          onClick={() => onAddLecture(course)}
          className="flex-1 inline-flex items-center justify-center gap-1 text-[11px] px-3 py-1.5 rounded-xl bg-sky-500/90 text-slate-950 hover:bg-sky-400"
        >
          <FaPlus size={10} />
          Add Lecture
        </button>
        <button
          onClick={() => onEdit(course)}
          className="px-3 py-1.5 rounded-xl bg-amber-500/90 text-slate-950 hover:bg-amber-400 text-[11px]"
        >
          <FaEdit size={10} />
        </button>
        <button
          onClick={() => onDelete(course._id)}
          className="px-3 py-1.5 rounded-xl bg-rose-500/90 text-slate-50 hover:bg-rose-400 text-[11px]"
        >
          <FaTrash size={10} />
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
