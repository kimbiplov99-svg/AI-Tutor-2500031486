import { useEffect, useMemo, useState } from 'react';
import { RefreshCw, Search, UserCheck, Users } from 'lucide-react';
import { getStudent, getStudents } from '../api/tutorApi';

export default function StudentsPanel({ backendOnline }) {
  const [students, setStudents] = useState([]);
  const [featuredStudent, setFeaturedStudent] = useState(null);
  const [source, setSource] = useState('fallback');
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');

  async function loadStudents() {
    setLoading(true);
    const [listRes, singleRes] = await Promise.all([getStudents(), getStudent()]);
    setStudents(Array.isArray(listRes.data) ? listRes.data : []);
    setFeaturedStudent(singleRes.data);
    setSource(listRes.source);
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    Promise.all([getStudents(), getStudent()]).then(([listRes, singleRes]) => {
      if (!active) return;
      setStudents(Array.isArray(listRes.data) ? listRes.data : []);
      setFeaturedStudent(singleRes.data);
      setSource(listRes.source);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [backendOnline]);

  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      const matchesSearch =
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.course.toLowerCase().includes(search.toLowerCase()) ||
        String(s.id).includes(search);
      const matchesGender =
        genderFilter === 'all' || s.gender.toLowerCase() === genderFilter;
      return matchesSearch && matchesGender;
    });
  }, [students, search, genderFilter]);

  return (
    <div className="stack-lg">
      <div className="grid-3">
        <div className="stat-card">
          <div className="stat-label">Total Students (`/students`)</div>
          <div className="stat-value">{students.length}</div>
          <div className="stat-meta">Source: {source === 'live' ? 'Live FastAPI' : 'Local Preview'}</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Active Course</div>
          <div className="stat-value">DSA</div>
          <div className="stat-meta">Data Structures &amp; Algorithms</div>
        </div>
        <div className="stat-card">
          <div className="stat-label">Featured Student (`/student`)</div>
          <div className="stat-value">{featuredStudent?.name || 'Ram'}</div>
          <div className="stat-meta">
            ID #{featuredStudent?.id || 1} • {featuredStudent?.gender || 'male'}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="card-title">
            <Users size={18} />
            <h2>Enrolled Students Directory</h2>
          </div>
          <button type="button" className="btn-secondary" onClick={loadStudents}>
            <RefreshCw size={14} className={loading ? 'spin' : ''} />
            <span>Reload</span>
          </button>
        </div>

        <div className="toolbar">
          <div className="search-input">
            <Search size={16} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, ID, or course..."
            />
          </div>
          <div className="filter-group">
            {['all', 'male', 'female'].map((g) => (
              <button
                key={g}
                type="button"
                className={`chip-btn ${genderFilter === g ? 'active' : ''}`}
                onClick={() => setGenderFilter(g)}
              >
                {g.charAt(0).toUpperCase() + g.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Course</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="empty-cell">
                    No matching students found.
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>#{student.id}</td>
                    <td className="bold-cell">{student.name}</td>
                    <td>
                      <span className="pill-neutral">{student.gender}</span>
                    </td>
                    <td>
                      <span className="tag-pill">{student.course}</span>
                    </td>
                    <td>
                      <span className="status-inline">
                        <UserCheck size={14} /> Enrolled
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
