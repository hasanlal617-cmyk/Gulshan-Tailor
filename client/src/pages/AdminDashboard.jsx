import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CheckCircle2,
  Cloud,
  Database,
  Edit3,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  LayoutDashboard,
  Loader2,
  LogOut,
  Menu,
  MessageSquare,
  Phone,
  Plus,
  Search,
  Settings,
  Star,
  Trash2,
  UploadCloud,
  X,
} from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';
import { GALLERY_CATEGORIES, resolveGalleryImageUrl } from '../components/GallerySection';

const UPLOAD_CATEGORIES = GALLERY_CATEGORIES.filter((c) => c !== 'All');

export const AdminDashboard = () => {
  const { admin, loading: authLoading, logout } = useAuth();
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState('gallery'); // 'overview' | 'gallery' | 'enquiries' | 'settings'
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [gallery, setGallery] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [health, setHealth] = useState({ database: 'checking', storage: 'checking' });
  const [loadingData, setLoadingData] = useState(true);

  // Filter state
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Upload state (supports single & multiple images)
  const [uploadFiles, setUploadFiles] = useState([]);
  const [uploadForm, setUploadForm] = useState({
    title: '',
    description: '',
    category: 'Kurta & Paijama Suit',
    featured: false,
  });
  const [perFileTitles, setPerFileTitles] = useState([]);
  const [uploading, setUploading] = useState(false);

  // Edit modal state
  const [editingItem, setEditingItem] = useState(null);
  const [editReplacementFile, setEditReplacementFile] = useState(null);
  const [savingEdit, setSavingEdit] = useState(false);

  // Password update state
  const [pwForm, setPwForm] = useState({ currentPassword: '', newPassword: '' });
  const [updatingPw, setUpdatingPw] = useState(false);

  useEffect(() => {
    if (!authLoading && !admin) {
      navigate('/admin/login', { replace: true });
    }
  }, [authLoading, admin, navigate]);

  const loadDashboardData = async () => {
    setLoadingData(true);
    try {
      const [galRes, enqRes, healthRes] = await Promise.all([
        api.get('/gallery'),
        api.get('/enquiries'),
        api.get('/health'),
      ]);
      const sorted = [...(galRes.data.items || [])]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .map((item) => ({
          ...item,
          imageUrl: resolveGalleryImageUrl(item.imageUrl),
        }));
      setGallery(sorted);
      setEnquiries(enqRes.data.enquiries || []);
      setHealth(healthRes.data);
    } catch (err) {
      toast.error('Failed to load dashboard data.');
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (admin) {
      loadDashboardData();
    }
  }, [admin]);

  const handleFileSelection = (e) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    setUploadFiles(files);
    setPerFileTitles(
      files.map((f) =>
        f.name
          .replace(/\.[^/.]+$/, '')
          .replace(/[-_]+/g, ' ')
          .trim()
      )
    );
  };

  const removeSelectedFile = (index) => {
    setUploadFiles((prev) => prev.filter((_, i) => i !== index));
    setPerFileTitles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleUploadSubmit = async (e) => {
    e.preventDefault();
    if (uploadFiles.length === 0) {
      toast.error('Please select one or more images to upload.');
      return;
    }

    setUploading(true);
    try {
      const fd = new FormData();
      uploadFiles.forEach((file) => fd.append('images', file));
      fd.append('title', uploadForm.title);
      fd.append('description', uploadForm.description);
      fd.append('category', uploadForm.category);
      fd.append('featured', String(uploadForm.featured));
      if (uploadFiles.length > 1) {
        fd.append('titles', JSON.stringify(perFileTitles));
      } else if (uploadForm.title.trim()) {
        fd.append('titles', JSON.stringify([uploadForm.title.trim()]));
      }

      const { data } = await api.post('/gallery', fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success(data.message || 'Images uploaded!');
      setUploadFiles([]);
      setPerFileTitles([]);
      setUploadForm({
        title: '',
        description: '',
        category: uploadForm.category,
        featured: false,
      });
      await loadDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    if (!editingItem) return;
    setSavingEdit(true);
    try {
      const fd = new FormData();
      fd.append('title', editingItem.title);
      fd.append('description', editingItem.description || '');
      fd.append('category', editingItem.category);
      fd.append('featured', String(Boolean(editingItem.featured)));
      if (editReplacementFile) {
        fd.append('image', editReplacementFile);
      }

      await api.put(`/gallery/${editingItem._id}`, fd, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Gallery item updated.');
      setEditingItem(null);
      setEditReplacementFile(null);
      await loadDashboardData();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Update failed.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleDeleteGallery = async (item) => {
    if (!window.confirm(`Delete "${item.title}" permanently?`)) return;
    try {
      await api.delete(`/gallery/${item._id}`);
      toast.success('Image deleted.');
      setGallery((prev) => prev.filter((g) => g._id !== item._id));
    } catch (err) {
      toast.error(err.response?.data?.message || 'Delete failed.');
    }
  };

  const handleEnquiryStatus = async (id, status) => {
    try {
      await api.patch(`/enquiries/${id}`, { status });
      setEnquiries((prev) =>
        prev.map((enq) => (enq._id === id ? { ...enq, status } : enq))
      );
      toast.success(`Marked as ${status}`);
    } catch {
      toast.error('Failed to update enquiry status.');
    }
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await api.delete(`/enquiries/${id}`);
      setEnquiries((prev) => prev.filter((e) => e._id !== id));
      toast.success('Enquiry deleted.');
    } catch {
      toast.error('Failed to delete enquiry.');
    }
  };

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setUpdatingPw(true);
    try {
      await api.post('/auth/change-password', pwForm);
      toast.success('Password updated successfully.');
      setPwForm({ currentPassword: '', newPassword: '' });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setUpdatingPw(false);
    }
  };

  if (authLoading || !admin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F7F2]">
        <Loader2 className="h-8 w-8 animate-spin text-[#087A45]" />
      </div>
    );
  }

  const filteredGallery = gallery.filter((item) => {
    const matchesCategory =
      filterCategory === 'All' || item.category === filterCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      item.title.toLowerCase().includes(q) ||
      (item.description || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const newEnquiriesCount = enquiries.filter((e) => e.status === 'New').length;

  const MENU_ITEMS = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'gallery', label: 'Gallery Manager', icon: ImageIcon, badge: gallery.length },
    {
      id: 'enquiries',
      label: 'Customer Enquiries',
      icon: MessageSquare,
      badge: newEnquiriesCount > 0 ? newEnquiriesCount : null,
    },
    { id: 'settings', label: 'Account & Storage', icon: Settings },
  ];

  return (
    <div className="flex min-h-screen bg-[#F8F7F2] text-[#252525]">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#174B35]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* White Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-[#F1F1ED] bg-white shadow-sm transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#087A45] via-[#174B35] to-[#E87932]" />
        <div className="flex items-center justify-between border-b border-[#F1F1ED] px-5 py-4">
          <BrandLogo variant="light" compact />
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-[#174B35] lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1.5 p-4">
          {MENU_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#174B35] text-white shadow-md'
                    : 'text-[#174B35] hover:bg-[#F8F7F2] hover:text-[#E87932]'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isActive ? 'text-[#F4A16B]' : 'text-[#087A45]'}`}
                  />
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge !== null && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      isActive
                        ? 'bg-[#E87932] text-white'
                        : 'bg-[#E87932]/15 text-[#E87932]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-[#F1F1ED] p-4">
          <Link
            to="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#087A45]/25 bg-[#F8F7F2] px-4 py-2.5 text-xs font-bold text-[#174B35] transition-colors hover:border-[#E87932] hover:text-[#E87932]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Live Website
          </Link>
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/admin/login');
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F1F1ED] px-4 py-2.5 text-xs font-bold text-[#252525] transition-colors hover:bg-[#E87932] hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Area (Light Cream Background) */}
      <div className="flex min-w-0 flex-1 flex-col overflow-x-hidden">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#F1F1ED] bg-white/95 px-4 py-3.5 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] p-2 text-[#174B35] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-lg font-extrabold text-[#174B35] sm:text-xl">
                {MENU_ITEMS.find((m) => m.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-[#252525]/65">
                Signed in as <strong className="text-[#087A45]">{admin.name}</strong>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden items-center gap-1.5 rounded-full bg-[#F8F7F2] px-3 py-1.5 text-xs font-semibold text-[#174B35] sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#087A45]" />
              DB: {health.database === 'mongodb' ? 'MongoDB' : 'Local Store'}
            </span>
            <span className="hidden items-center gap-1.5 rounded-full bg-[#F8F7F2] px-3 py-1.5 text-xs font-semibold text-[#174B35] sm:inline-flex">
              <span className="h-2 w-2 rounded-full bg-[#E87932]" />
              Media: {health.storage === 'cloudinary' ? 'Cloudinary' : 'Local Uploads'}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8">
          {loadingData ? (
            <div className="flex items-center justify-center py-20">
              <Loader2 className="h-8 w-8 animate-spin text-[#087A45]" />
            </div>
          ) : (
            <>
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    <div className="rounded-2xl border border-[#F1F1ED] bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#252525]/60">
                          Total Gallery Photos
                        </p>
                        <ImageIcon className="h-5 w-5 text-[#087A45]" />
                      </div>
                      <p className="mt-3 text-3xl font-extrabold text-[#174B35]">
                        {gallery.length}
                      </p>
                      <p className="mt-1 text-xs font-semibold text-[#E87932]">
                        Across {UPLOAD_CATEGORIES.length} card categories
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#F1F1ED] bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#252525]/60">
                          Featured Designs
                        </p>
                        <Star className="h-5 w-5 text-[#E87932]" />
                      </div>
                      <p className="mt-3 text-3xl font-extrabold text-[#174B35]">
                        {gallery.filter((g) => g.featured).length}
                      </p>
                      <p className="mt-1 text-xs text-[#252525]/65">Highlighted in portfolio</p>
                    </div>

                    <div className="rounded-2xl border border-[#F1F1ED] bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#252525]/60">
                          New Enquiries
                        </p>
                        <MessageSquare className="h-5 w-5 text-[#E87932]" />
                      </div>
                      <p className="mt-3 text-3xl font-extrabold text-[#174B35]">
                        {newEnquiriesCount}
                      </p>
                      <p className="mt-1 text-xs text-[#252525]/65">
                        Total received: {enquiries.length}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#F1F1ED] bg-white p-6 shadow-sm">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold uppercase tracking-wider text-[#252525]/60">
                          Cloud Status
                        </p>
                        <Cloud className="h-5 w-5 text-[#087A45]" />
                      </div>
                      <p className="mt-3 text-lg font-extrabold text-[#087A45]">
                        {health.storage === 'cloudinary' ? 'Cloudinary Active' : 'Local Storage'}
                      </p>
                      <p className="mt-1 text-xs text-[#252525]/65">
                        DB: {health.database === 'mongodb' ? 'MongoDB Connected' : 'Local Fallback'}
                      </p>
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm">
                    <h2 className="text-lg font-bold text-[#174B35]">Quick Actions</h2>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveTab('gallery')}
                        className="btn-brand-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                      >
                        <Plus className="h-4 w-4" />
                        Upload New Tailoring Photos
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('enquiries')}
                        className="btn-brand-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-bold"
                      >
                        <MessageSquare className="h-4 w-4 text-[#E87932]" />
                        Review Customer Enquiries
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* GALLERY MANAGER TAB */}
              {activeTab === 'gallery' && (
                <div className="space-y-8">
                  {/* Upload Card */}
                  <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E87932]/15 px-3 py-1 text-xs font-bold text-[#E87932]">
                          <UploadCloud className="h-3.5 w-3.5" />
                          Single &amp; Multiple Upload
                        </span>
                        <h2 className="mt-2 text-xl font-extrabold text-[#174B35]">
                          Upload Photos to Tailoring Gallery
                        </h2>
                      </div>
                      <span className="text-xs font-medium text-[#252525]/65">
                        Supports JPG, PNG, WEBP (up to 20 files at once)
                      </span>
                    </div>

                    <form onSubmit={handleUploadSubmit} className="mt-6 space-y-5">
                      {/* Dropzone / File input */}
                      <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#E87932]/60 bg-[#F8F7F2] px-6 py-8 text-center transition-colors hover:border-[#087A45] hover:bg-[#087A45]/5">
                        <UploadCloud className="h-10 w-10 text-[#E87932]" />
                        <p className="mt-3 text-sm font-bold text-[#174B35]">
                          Click to select single or multiple tailoring images
                        </p>
                        <p className="mt-1 text-xs text-[#252525]/65">
                          Uploaded images appear immediately at the top of the public gallery
                        </p>
                        <input
                          type="file"
                          multiple
                          accept="image/*"
                          onChange={handleFileSelection}
                          className="hidden"
                        />
                      </label>

                      {/* Selected Files Preview */}
                      {uploadFiles.length > 0 && (
                        <div className="rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] p-4">
                          <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#174B35]">
                            Selected Files ({uploadFiles.length})
                          </p>
                          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                            {uploadFiles.map((file, idx) => (
                              <div
                                key={`${file.name}-${idx}`}
                                className="flex items-center gap-3 rounded-xl bg-white p-2.5 shadow-sm"
                              >
                                <img
                                  src={URL.createObjectURL(file)}
                                  alt={file.name}
                                  className="h-14 w-14 shrink-0 rounded-lg object-cover"
                                />
                                <div className="min-w-0 flex-1">
                                  <input
                                    type="text"
                                    value={perFileTitles[idx] || ''}
                                    onChange={(e) => {
                                      const next = [...perFileTitles];
                                      next[idx] = e.target.value;
                                      setPerFileTitles(next);
                                    }}
                                    placeholder="Image title"
                                    className="w-full rounded-lg border border-[#F1F1ED] px-2 py-1 text-xs font-semibold text-[#174B35] outline-none focus:border-[#087A45]"
                                  />
                                  <p className="mt-1 truncate text-[10px] text-[#252525]/60">
                                    {(file.size / 1024).toFixed(0)} KB
                                  </p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => removeSelectedFile(idx)}
                                  className="rounded-lg p-1 text-[#252525]/50 hover:text-[#E87932]"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                            {uploadFiles.length > 1 ? 'Base Title (Optional)' : 'Image Title'}
                          </label>
                          <input
                            type="text"
                            value={uploadForm.title}
                            onChange={(e) =>
                              setUploadForm({ ...uploadForm, title: e.target.value })
                            }
                            placeholder="e.g. Bespoke Linen Kurta"
                            className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                          />
                        </div>

                        <div>
                          <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                            Category
                          </label>
                          <select
                            value={uploadForm.category}
                            onChange={(e) =>
                              setUploadForm({ ...uploadForm, category: e.target.value })
                            }
                            className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm font-semibold text-[#174B35] outline-none focus:border-[#087A45] focus:bg-white"
                          >
                            {UPLOAD_CATEGORIES.map((cat) => (
                              <option key={cat} value={cat}>
                                {cat}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div className="flex items-end">
                          <label className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm font-semibold text-[#174B35]">
                            <input
                              type="checkbox"
                              checked={uploadForm.featured}
                              onChange={(e) =>
                                setUploadForm({ ...uploadForm, featured: e.target.checked })
                              }
                              className="h-4 w-4 accent-[#E87932]"
                            />
                            Mark as Featured
                          </label>
                        </div>
                      </div>

                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                          Description
                        </label>
                        <textarea
                          rows={2}
                          value={uploadForm.description}
                          onChange={(e) =>
                            setUploadForm({ ...uploadForm, description: e.target.value })
                          }
                          placeholder="Fabric details, stitching style, collar/fit notes..."
                          className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={uploading}
                        className="btn-brand-primary inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold shadow-sm disabled:opacity-60"
                      >
                        {uploading ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Uploading {uploadFiles.length} file(s)...
                          </>
                        ) : (
                          <>
                            <UploadCloud className="h-4 w-4" />
                            Publish to Gallery
                          </>
                        )}
                      </button>
                    </form>
                  </div>

                  {/* Manage Existing Gallery Items */}
                  <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm sm:p-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <h2 className="text-xl font-extrabold text-[#174B35]">
                        Manage Gallery ({filteredGallery.length})
                      </h2>

                      <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                        <div className="relative w-full sm:w-auto">
                          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#252525]/45" />
                          <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search title..."
                            className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] py-2 pl-9 pr-3 text-xs outline-none focus:border-[#087A45] sm:w-48"
                          />
                        </div>

                        <select
                          value={filterCategory}
                          onChange={(e) => setFilterCategory(e.target.value)}
                          className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-3 py-2 text-xs font-bold text-[#174B35] outline-none focus:border-[#087A45] sm:w-auto"
                        >
                          {GALLERY_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {filteredGallery.length === 0 ? (
                      <div className="mt-8 rounded-2xl border border-dashed border-[#087A45]/25 bg-[#F8F7F2] p-10 text-center text-sm text-[#252525]/70">
                        <FolderOpen className="mx-auto h-8 w-8 text-[#E87932]" />
                        <p className="mt-2 font-semibold">No matching gallery items found.</p>
                      </div>
                    ) : (
                      <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredGallery.map((item) => (
                          <div
                            key={item._id}
                            className="flex flex-col overflow-hidden rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] transition-shadow hover:shadow-md"
                          >
                            <div className="relative aspect-[4/3] bg-white">
                              <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="h-full w-full object-cover"
                              />
                              <span className="absolute left-3 top-3 rounded-full bg-[#174B35]/90 px-2.5 py-1 text-[10px] font-bold text-white">
                                {item.category}
                              </span>
                              {item.featured && (
                                <span className="absolute right-3 top-3 rounded-full bg-[#E87932] px-2.5 py-1 text-[10px] font-bold text-white">
                                  Featured
                                </span>
                              )}
                            </div>

                            <div className="flex flex-1 flex-col justify-between bg-white p-4">
                              <div>
                                <h3 className="line-clamp-1 text-sm font-bold text-[#174B35]">
                                  {item.title}
                                </h3>
                                <p className="mt-1 line-clamp-2 text-xs text-[#252525]/70">
                                  {item.description || 'No description'}
                                </p>
                              </div>

                              <div className="mt-4 flex items-center gap-2 border-t border-[#F1F1ED] pt-3">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setEditingItem({ ...item });
                                    setEditReplacementFile(null);
                                  }}
                                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#087A45]/10 px-3 py-2 text-xs font-bold text-[#087A45] transition-colors hover:bg-[#087A45] hover:text-white"
                                >
                                  <Edit3 className="h-3.5 w-3.5" />
                                  Edit
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteGallery(item)}
                                  className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#E87932]/10 px-3 py-2 text-xs font-bold text-[#E87932] transition-colors hover:bg-[#E87932] hover:text-white"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                  Delete
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* ENQUIRIES TAB */}
              {activeTab === 'enquiries' && (
                <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm sm:p-8">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-extrabold text-[#174B35]">
                      Customer Enquiries ({enquiries.length})
                    </h2>
                  </div>

                  {enquiries.length === 0 ? (
                    <div className="mt-8 rounded-2xl border border-dashed border-[#087A45]/25 bg-[#F8F7F2] p-10 text-center">
                      <MessageSquare className="mx-auto h-9 w-9 text-[#E87932]" />
                      <p className="mt-2 text-sm font-semibold text-[#174B35]">
                        No customer enquiries yet.
                      </p>
                    </div>
                  ) : (
                    <div className="mt-6 space-y-4">
                      {enquiries.map((enq) => (
                        <div
                          key={enq._id}
                          className="rounded-2xl border border-[#F1F1ED] bg-[#F8F7F2] p-5"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-4">
                            <div>
                              <div className="flex flex-wrap items-center gap-2.5">
                                <h3 className="text-base font-extrabold text-[#174B35]">
                                  {enq.name}
                                </h3>
                                <span className="rounded-full bg-[#087A45]/10 px-2.5 py-0.5 text-xs font-bold text-[#087A45]">
                                  {enq.service}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                    enq.status === 'New'
                                      ? 'bg-[#E87932] text-white'
                                      : enq.status === 'Contacted'
                                        ? 'bg-[#F4A16B]/30 text-[#174B35]'
                                        : 'bg-[#087A45] text-white'
                                  }`}
                                >
                                  {enq.status}
                                </span>
                              </div>
                              <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs font-semibold text-[#252525]/75">
                                <a
                                  href={`tel:${enq.phone}`}
                                  className="inline-flex items-center gap-1 text-[#087A45] hover:text-[#E87932]"
                                >
                                  <Phone className="h-3.5 w-3.5" />
                                  {enq.phone}
                                </a>
                                {enq.email && <span>{enq.email}</span>}
                                <span>
                                  {new Date(enq.createdAt).toLocaleString('en-IN')}
                                </span>
                              </div>
                              <p className="mt-3 text-sm text-[#252525]">{enq.message}</p>
                            </div>

                            <div className="flex items-center gap-2">
                              <select
                                value={enq.status}
                                onChange={(e) =>
                                  handleEnquiryStatus(enq._id, e.target.value)
                                }
                                className="rounded-xl border border-[#F1F1ED] bg-white px-3 py-1.5 text-xs font-bold text-[#174B35] outline-none"
                              >
                                <option value="New">New</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Completed">Completed</option>
                              </select>
                              <button
                                type="button"
                                onClick={() => handleDeleteEnquiry(enq._id)}
                                className="rounded-xl bg-white p-2 text-[#E87932] shadow-sm hover:bg-[#E87932] hover:text-white"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* SETTINGS & STORAGE TAB */}
              {activeTab === 'settings' && (
                <div className="grid gap-6 lg:grid-cols-2">
                  <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="text-lg font-extrabold text-[#174B35]">
                      Database &amp; Cloudinary Status
                    </h2>
                    <div className="mt-5 space-y-4">
                      <div className="flex items-center justify-between rounded-2xl bg-[#F8F7F2] p-4">
                        <div className="flex items-center gap-3">
                          <Database className="h-5 w-5 text-[#087A45]" />
                          <div>
                            <p className="text-sm font-bold text-[#174B35]">Database Engine</p>
                            <p className="text-xs text-[#252525]/70">
                              {health.database === 'mongodb'
                                ? 'Connected to MongoDB'
                                : 'Local JSON fallback active (set MONGO_URI in .env for MongoDB)'}
                            </p>
                          </div>
                        </div>
                        <CheckCircle2
                          className={`h-5 w-5 ${
                            health.database === 'mongodb'
                              ? 'text-[#087A45]'
                              : 'text-[#E87932]'
                          }`}
                        />
                      </div>

                      <div className="flex items-center justify-between rounded-2xl bg-[#F8F7F2] p-4">
                        <div className="flex items-center gap-3">
                          <Cloud className="h-5 w-5 text-[#E87932]" />
                          <div>
                            <p className="text-sm font-bold text-[#174B35]">Image Storage</p>
                            <p className="text-xs text-[#252525]/70">
                              {health.storage === 'cloudinary'
                                ? 'Connected to Cloudinary CDN'
                                : 'Local /uploads fallback (set CLOUDINARY_* keys in .env)'}
                            </p>
                          </div>
                        </div>
                        <CheckCircle2
                          className={`h-5 w-5 ${
                            health.storage === 'cloudinary'
                              ? 'text-[#087A45]'
                              : 'text-[#E87932]'
                          }`}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="rounded-3xl border border-[#F1F1ED] bg-white p-6 shadow-sm sm:p-8">
                    <h2 className="text-lg font-extrabold text-[#174B35]">
                      Change Admin Password
                    </h2>
                    <form onSubmit={handlePasswordChange} className="mt-5 space-y-4">
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                          Current Password
                        </label>
                        <input
                          type="password"
                          required
                          value={pwForm.currentPassword}
                          onChange={(e) =>
                            setPwForm({ ...pwForm, currentPassword: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                        />
                      </div>
                      <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                          New Password (min 6 chars)
                        </label>
                        <input
                          type="password"
                          required
                          minLength={6}
                          value={pwForm.newPassword}
                          onChange={(e) =>
                            setPwForm({ ...pwForm, newPassword: e.target.value })
                          }
                          className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                        />
                      </div>
                      <button
                        type="submit"
                        disabled={updatingPw}
                        className="btn-brand-primary rounded-xl px-5 py-2.5 text-sm font-bold disabled:opacity-60"
                      >
                        {updatingPw ? 'Updating...' : 'Update Password'}
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </>
          )}
        </main>
      </div>

      {/* Edit Gallery Item Modal */}
      {editingItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#174B35]/70 p-4 backdrop-blur-sm"
          onClick={() => setEditingItem(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-extrabold text-[#174B35]">Edit Showcase</h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-full p-1.5 text-[#252525]/60 hover:bg-[#F8F7F2] hover:text-[#E87932]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleEditSave} className="mt-5 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, title: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Category
                </label>
                <select
                  value={editingItem.category}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, category: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm font-semibold text-[#174B35] outline-none focus:border-[#087A45]"
                >
                  {UPLOAD_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={editingItem.description || ''}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-4 py-2.5 text-sm outline-none focus:border-[#087A45] focus:bg-white"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#174B35]">
                  Replace Image (Optional)
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setEditReplacementFile(e.target.files?.[0] || null)}
                  className="w-full rounded-xl border border-[#F1F1ED] bg-[#F8F7F2] px-3 py-2 text-xs"
                />
              </div>

              <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold text-[#174B35]">
                <input
                  type="checkbox"
                  checked={Boolean(editingItem.featured)}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, featured: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#E87932]"
                />
                Feature this design in the portfolio
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingItem(null)}
                  className="rounded-xl bg-[#F1F1ED] px-5 py-2.5 text-sm font-bold text-[#252525]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="btn-brand-primary rounded-xl px-6 py-2.5 text-sm font-bold disabled:opacity-60"
                >
                  {savingEdit ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
