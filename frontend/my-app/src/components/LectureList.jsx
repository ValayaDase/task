import {
  FaCalendarAlt,
  FaClock,
  FaEdit,
  FaTrash,
  FaUser
} from 'react-icons/fa';
import { formatDate, getStatusColor, isPastDate } from '../utils/helpers';

const LectureList = ({ lectures, onEdit, onDelete, showActions = true }) => {
  if (!lectures.length) {
    return (
      <div className="bg-white rounded-xl shadow p-8 text-center text-sm text-gray-500">
        No lectures scheduled.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {lectures.map((lecture) => (
        <div
          key={lecture._id}
          className="bg-white rounded-xl shadow p-4 flex flex-col gap-3"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="text-sm font-semibold text-gray-800">
                {lecture.course?.name || 'Unknown course'}
              </div>
              <div className="text-xs text-gray-500">
                {lecture.batchName}
              </div>
            </div>
            <span
              className={`px-2 py-1 rounded-full text-[10px] font-semibold ${getStatusColor(
                lecture.status
              )}`}
            >
              {lecture.status}
            </span>
          </div>

          <div className="flex flex-wrap gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-2">
              <FaCalendarAlt className="text-sky-600" />
              <span className={isPastDate(lecture.date) ? 'text-gray-400' : ''}>
                {formatDate(lecture.date)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FaClock className="text-sky-600" />
              <span>
                {lecture.startTime} - {lecture.endTime}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <FaUser className="text-sky-600" />
              <span>{lecture.instructor?.name || 'Unknown instructor'}</span>
            </div>
          </div>

          {showActions && (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(lecture)}
                className="px-3 py-1 rounded-lg bg-yellow-500 text-white text-xs hover:bg-yellow-600 inline-flex items-center gap-1"
              >
                <FaEdit size={10} /> Edit
              </button>
              <button
                onClick={() => onDelete(lecture._id)}
                className="px-3 py-1 rounded-lg bg-red-500 text-white text-xs hover:bg-red-600 inline-flex items-center gap-1"
              >
                <FaTrash size={10} /> Delete
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LectureList;
