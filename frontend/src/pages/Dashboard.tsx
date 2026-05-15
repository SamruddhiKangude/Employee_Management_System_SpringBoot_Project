import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import { 
  Users, Plus, LogOut, 
  ChevronLeft, ChevronRight, Edit2, Trash2, 
  ArrowUpDown, Loader2, X, User as UserIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface Employee {
  id: number;
  name: string;
  email: string;
  department: string;
  position: string;
  salary: number;
  dateOfJoining: string;
}

const Dashboard = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [sortBy, setSortBy] = useState('id');
  const [sortDir, setSortDir] = useState('asc');
  const [showModal, setShowModal] = useState(false);
  const [currentEmployee, setCurrentEmployee] = useState<Partial<Employee> | null>(null);
  const [user, setUser] = useState<any>(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    setUser(userData);
    fetchEmployees();
  }, [page, sortBy, sortDir]);

  const fetchEmployees = async () => {
    setLoading(true);
    try {
      const response = await api.get(`/employees?page=${page}&sortBy=${sortBy}&sortDir=${sortDir}`);
      setEmployees(response.data.content);
      setTotalPages(response.data.totalPages);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        fetchEmployees();
      } catch (err) {
        alert('Action forbidden: Admins only');
      }
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (currentEmployee?.id) {
        await api.put(`/employees/${currentEmployee.id}`, currentEmployee);
      } else {
        await api.post('/employees', currentEmployee);
      }
      setShowModal(false);
      fetchEmployees();
    } catch (err) {
      alert('Action forbidden: Admins only');
    }
  };

  const toggleSort = (field: string) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('asc');
    }
  };

  const isAdmin = user?.roles?.includes('ROLE_ADMIN');

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="nav">
        <div className="container flex items-center justify-between" style={{height: '100%'}}>
          <div className="flex items-center gap-2">
            <div className="btn-primary" style={{padding: '8px', borderRadius: '10px'}}>
              <Users size={24} />
            </div>
            <span style={{fontSize: '1.5rem', fontWeight: 700, letterSpacing: '-0.5px'}}>EmpManager</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div style={{textAlign: 'right'}}>
              <p style={{fontSize: '0.9rem', fontWeight: 600}}>{user?.username}</p>
              <p style={{fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'capitalize'}}>
                {user?.roles?.[0]?.replace('ROLE_', '').toLowerCase()}
              </p>
            </div>
            <button onClick={handleLogout} className="btn-error btn" style={{borderRadius: '50%', padding: '10px'}}>
              <LogOut size={20} />
            </button>
          </div>
        </div>
      </nav>

      <main className="container" style={{paddingTop: '40px', paddingBottom: '40px'}}>
        <div className="flex justify-between items-center" style={{marginBottom: '32px'}}>
          <div>
            <h1 style={{fontSize: '2.5rem', fontWeight: 800, marginBottom: '4px'}}>Employees</h1>
            <p style={{color: 'var(--text-muted)'}}>Manage your organization's workforce and payroll</p>
          </div>
          {isAdmin && (
            <button 
              onClick={() => { setCurrentEmployee({}); setShowModal(true); }}
              className="btn btn-primary"
            >
              <Plus size={20} /> Add New Employee
            </button>
          )}
        </div>

        {/* Table Section */}
        <div className="glass-morphism table-card animate-up">
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th onClick={() => toggleSort('id')} style={{cursor: 'pointer'}}>
                    ID <ArrowUpDown size={14} style={{marginLeft: '4px'}} />
                  </th>
                  <th onClick={() => toggleSort('name')} style={{cursor: 'pointer'}}>
                    Name <ArrowUpDown size={14} style={{marginLeft: '4px'}} />
                  </th>
                  <th>Department</th>
                  <th>Position</th>
                  <th onClick={() => toggleSort('salary')} style={{cursor: 'pointer'}}>
                    Salary <ArrowUpDown size={14} style={{marginLeft: '4px'}} />
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan={6} style={{textAlign: 'center', padding: '100px'}}>
                      <Loader2 className="animate-spin" size={40} style={{margin: '0 auto', color: 'var(--primary)'}} />
                    </td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{textAlign: 'center', padding: '100px', color: 'var(--text-muted)'}}>
                      No employee records found. Create one to get started!
                    </td>
                  </tr>
                ) : (
                  employees.map((emp) => (
                    <tr key={emp.id}>
                      <td style={{fontWeight: 600, color: 'var(--text-muted)'}}>#{emp.id}</td>
                      <td>
                        <div style={{fontWeight: 600}}>{emp.name}</div>
                        <div style={{fontSize: '0.8rem', color: 'var(--text-muted)'}}>{emp.email}</div>
                      </td>
                      <td><span className="badge">{emp.department}</span></td>
                      <td>{emp.position}</td>
                      <td style={{fontWeight: 600}}>${emp.salary.toLocaleString()}</td>
                      <td>
                        <div className="flex gap-2">
                          {isAdmin ? (
                            <>
                              <button 
                                onClick={() => { setCurrentEmployee(emp); setShowModal(true); }}
                                className="btn" style={{padding: '8px', background: 'rgba(99, 102, 241, 0.1)', color: 'var(--primary)'}}
                              >
                                <Edit2 size={16} />
                              </button>
                              <button 
                                onClick={() => handleDelete(emp.id)}
                                className="btn" style={{padding: '8px', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--error)'}}
                              >
                                <Trash2 size={16} />
                              </button>
                            </>
                          ) : (
                            <span style={{fontSize: '0.8rem', color: 'var(--text-muted)', fontStyle: 'italic'}}>Read Only</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div style={{padding: '20px', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <span style={{fontSize: '0.9rem', color: 'var(--text-muted)'}}>
              Showing page <strong>{page + 1}</strong> of {totalPages || 1}
            </span>
            <div className="flex gap-2">
              <button 
                disabled={page === 0 || loading}
                onClick={() => setPage(page - 1)}
                className="btn" style={{padding: '8px', background: 'var(--surface-light)'}}
              >
                <ChevronLeft size={20} />
              </button>
              <button 
                disabled={page >= totalPages - 1 || loading}
                onClick={() => setPage(page + 1)}
                className="btn" style={{padding: '8px', background: 'var(--surface-light)'}}
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <div className="modal-overlay">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass-morphism modal-content"
            >
              <div className="flex justify-between items-center" style={{marginBottom: '30px'}}>
                <h2 style={{fontSize: '1.8rem', fontWeight: 700}}>{currentEmployee?.id ? 'Edit Employee' : 'Add Employee'}</h2>
                <button onClick={() => setShowModal(false)} className="btn" style={{padding: '8px', borderRadius: '50%'}}>
                  <X size={20} />
                </button>
              </div>

              <form onSubmit={handleSave}>
                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                  <div className="input-group">
                    <label>Full Name</label>
                    <input 
                      required
                      value={currentEmployee?.name || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, name: e.target.value})}
                      placeholder="e.g. Jane Doe"
                    />
                  </div>
                  <div className="input-group">
                    <label>Email Address</label>
                    <input 
                      required
                      type="email"
                      value={currentEmployee?.email || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, email: e.target.value})}
                      placeholder="jane@company.com"
                    />
                  </div>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                  <div className="input-group">
                    <label>Department</label>
                    <select 
                      required
                      value={currentEmployee?.department || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, department: e.target.value})}
                    >
                      <option value="">Select Dept</option>
                      <option value="IT">Engineering / IT</option>
                      <option value="HR">Human Resources</option>
                      <option value="Finance">Finance</option>
                      <option value="Marketing">Marketing</option>
                    </select>
                  </div>
                  <div className="input-group">
                    <label>Position</label>
                    <input 
                      required
                      value={currentEmployee?.position || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, position: e.target.value})}
                      placeholder="e.g. Lead Developer"
                    />
                  </div>
                </div>

                <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px'}}>
                  <div className="input-group">
                    <label>Salary ($)</label>
                    <input 
                      required
                      type="number"
                      value={currentEmployee?.salary || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, salary: Number(e.target.value)})}
                      placeholder="65000"
                    />
                  </div>
                  <div className="input-group">
                    <label>Joining Date</label>
                    <input 
                      required
                      type="date"
                      value={currentEmployee?.dateOfJoining || ''} 
                      onChange={e => setCurrentEmployee({...currentEmployee, dateOfJoining: e.target.value})}
                    />
                  </div>
                </div>

                <div className="flex gap-4" style={{marginTop: '20px'}}>
                  <button type="button" onClick={() => setShowModal(false)} className="btn" style={{flex: 1, background: 'var(--surface-light)', justifyContent: 'center'}}>
                    Cancel
                  </button>
                  <button type="submit" className="btn btn-primary" style={{flex: 1, justifyContent: 'center'}}>
                    {currentEmployee?.id ? 'Save Changes' : 'Create Record'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
