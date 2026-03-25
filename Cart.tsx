import React, { useState } from 'react';
import { LayoutDashboard, ShoppingBag, Users, TrendingUp, Bell, Search, Filter, MoreVertical, CheckCircle, Clock, Truck, Plus, Edit2, Trash2, X, Save, Shield, ShieldCheck, Newspaper, Tag, Percent, AlertTriangle, Eye, MapPin, Phone, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ORDERS, BOOKS, MOCK_USERS, DISCOUNT_CODES } from '../constants';
import { cn, formatCurrency } from '../lib/utils';
import { Book, User, DiscountCode, Order } from '../types';

interface AdminProps {
  isDarkMode: boolean;
  books: Book[];
  setBooks: React.Dispatch<React.SetStateAction<Book[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  users: User[];
  setUsers: React.Dispatch<React.SetStateAction<User[]>>;
  discounts: DiscountCode[];
  setDiscounts: React.Dispatch<React.SetStateAction<DiscountCode[]>>;
}

export default function Admin({ 
  isDarkMode, 
  books, 
  setBooks, 
  orders, 
  setOrders, 
  users, 
  setUsers, 
  discounts, 
  setDiscounts 
}: AdminProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [isAddingBook, setIsAddingBook] = useState(false);
  const [isAddingDiscount, setIsAddingDiscount] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [viewingOrder, setViewingOrder] = useState<Order | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<{
    id: string;
    type: 'book' | 'user' | 'discount' | 'order';
    title: string;
  } | null>(null);

  const handleSaveBook = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const bookData = {
      title: formData.get('title') as string,
      author: formData.get('author') as string,
      price: Number(formData.get('price')),
      genre: formData.get('genre') as any,
      image: formData.get('image') as string,
      description: formData.get('description') as string,
      rating: 4.5,
      reviews: 0,
    };

    setIsSaving(true);
    setTimeout(() => {
      if (editingBook) {
        setBooks(prev => prev.map(b => b.id === editingBook.id ? { ...b, ...bookData } : b));
      } else {
        const newBook: Book = {
          id: Math.random().toString(36).substr(2, 9),
          ...bookData,
        };
        setBooks(prev => [newBook, ...prev]);
      }
      setIsSaving(false);
      setEditingBook(null);
      setIsAddingBook(false);
      alert('Thao tác thành công!');
    }, 1000);
  };

  const handleDeleteBook = (id: string) => {
    const book = books.find(b => b.id === id);
    if (book) {
      setDeleteConfirm({ id, type: 'book', title: book.title });
    }
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const userData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      address: formData.get('address') as string,
      avatar: formData.get('avatar') as string,
      role: formData.get('role') as 'customer' | 'admin',
      isHost: formData.get('isHost') === 'on',
    };

    setIsSaving(true);
    setTimeout(() => {
      if (editingUser) {
        setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...userData } : u));
      } else {
        const newUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          ...userData,
        };
        setUsers(prev => [newUser, ...prev]);
      }
      setIsSaving(false);
      setEditingUser(null);
      setIsAddingUser(false);
      alert(editingUser ? 'Cập nhật người dùng thành công!' : 'Thêm người dùng thành công!');
    }, 1000);
  };

  const handleDeleteUser = (id: string) => {
    const user = users.find(u => u.id === id);
    if (user) {
      setDeleteConfirm({ id, type: 'user', title: user.name });
    }
  };

  const handleSaveDiscount = (e: React.FormEvent) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const discountData = {
      code: (formData.get('code') as string).toUpperCase(),
      percentage: Number(formData.get('percentage')),
      description: formData.get('description') as string,
      expiryDate: formData.get('expiryDate') as string,
      createdBy: 'Admin',
    };

    setIsSaving(true);
    setTimeout(() => {
      const newDiscount: DiscountCode = {
        id: Math.random().toString(36).substr(2, 9),
        ...discountData,
      };
      setDiscounts(prev => [newDiscount, ...prev]);
      setIsSaving(false);
      setIsAddingDiscount(false);
      alert('Thêm mã giảm giá thành công!');
    }, 1000);
  };

  const handleDeleteDiscount = (id: string) => {
    const discount = discounts.find(d => d.id === id);
    if (discount) {
      setDeleteConfirm({ id, type: 'discount', title: discount.code });
    }
  };

  const handleDeleteOrder = (id: string) => {
    const order = orders.find(o => o.id === id);
    if (order) {
      setDeleteConfirm({ id, type: 'order', title: `Đơn hàng ${order.id}` });
    }
  };

  const handleConfirmDelete = () => {
    if (!deleteConfirm) return;
    
    const { id, type } = deleteConfirm;
    
    if (type === 'book') {
      setBooks(prev => prev.filter(b => b.id !== id));
    } else if (type === 'user') {
      setUsers(prev => prev.filter(u => u.id !== id));
    } else if (type === 'discount') {
      setDiscounts(prev => prev.filter(d => d.id !== id));
    } else if (type === 'order') {
      setOrders(prev => prev.filter(o => o.id !== id));
    }
    
    setDeleteConfirm(null);
  };

  const stats = [
    { icon: <TrendingUp className="w-6 h-6" />, label: 'Doanh thu', value: '12.500.000₫', trend: '+12.5%', color: 'bg-green-500' },
    { icon: <ShoppingBag className="w-6 h-6" />, label: 'Đơn hàng', value: '1,250', trend: '+8.2%', color: 'bg-blue-500' },
    { icon: <Users className="w-6 h-6" />, label: 'Khách hàng', value: '850', trend: '+5.4%', color: 'bg-purple-500' },
    { icon: <Bell className="w-6 h-6" />, label: 'Thông báo', value: '12', trend: '-2.1%', color: 'bg-orange-500' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
      case 'Shipping': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
      case 'Pending': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
      default: return 'bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completed': return <CheckCircle className="w-4 h-4" />;
      case 'Shipping': return <Truck className="w-4 h-4" />;
      case 'Pending': return <Clock className="w-4 h-4" />;
      default: return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <aside className="w-full md:w-64 space-y-2">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'dashboard' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <LayoutDashboard className="w-5 h-5" /> Tổng quan
          </button>
          <button
            onClick={() => setActiveTab('products')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'products' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <ShoppingBag className="w-5 h-5" /> Quản lý sản phẩm
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'orders' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <ShoppingBag className="w-5 h-5" /> Đơn hàng
          </button>
          <button
            onClick={() => setActiveTab('customers')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'customers' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <Users className="w-5 h-5" /> Khách hàng
          </button>
          <button
            onClick={() => setActiveTab('discounts')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'discounts' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <Tag className="w-5 h-5" /> Mã giảm giá
          </button>
          <button
            onClick={() => setActiveTab('news')}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all",
              activeTab === 'news' ? "bg-orange-600 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400"
            )}
          >
            <Newspaper className="w-5 h-5" /> Quản lý tin tức
          </button>
        </aside>

        {/* Main Content */}
        <main className="flex-1 space-y-10">
          {activeTab === 'dashboard' && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={cn(
                      "p-6 rounded-3xl border flex flex-col transition-all",
                      isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
                    )}
                  >
                    <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white mb-4 shadow-lg", stat.color)}>
                      {stat.icon}
                    </div>
                    <p className="text-sm text-zinc-500 mb-1">{stat.label}</p>
                    <div className="flex items-baseline gap-2">
                      <h3 className="text-2xl font-bold">{stat.value}</h3>
                      <span className={cn("text-xs font-bold", stat.trend.startsWith('+') ? "text-green-500" : "text-red-500")}>
                        {stat.trend}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sales Analytics (Mock) */}
                <div className={cn(
                  "lg:col-span-2 p-8 rounded-3xl border",
                  isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
                )}>
                  <div className="flex justify-between items-center mb-8">
                    <h3 className="text-xl font-bold">Phân tích doanh thu</h3>
                    <select className="bg-transparent text-sm font-bold text-zinc-500 focus:outline-none">
                      <option>7 ngày qua</option>
                      <option>30 ngày qua</option>
                    </select>
                  </div>
                  <div className="h-64 flex items-end gap-4">
                    {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-2">
                        <motion.div
                          initial={{ height: 0 }}
                          animate={{ height: `${h}%` }}
                          transition={{ delay: i * 0.1, duration: 1 }}
                          className="w-full bg-orange-600/20 hover:bg-orange-600 transition-all rounded-t-lg"
                        />
                        <span className="text-[10px] text-zinc-500 font-bold">T{i+2}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Notifications (Mock) */}
                <div className={cn(
                  "p-8 rounded-3xl border",
                  isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
                )}>
                  <h3 className="text-xl font-bold mb-6">Thông báo mới</h3>
                  <div className="space-y-6">
                    {[1, 2, 3].map((_, i) => (
                      <div key={i} className="flex gap-4">
                        <div className="w-10 h-10 bg-orange-600/10 text-orange-600 rounded-xl flex items-center justify-center shrink-0">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold leading-tight mb-1">Đơn hàng mới #ORD00{i+4}</p>
                          <p className="text-xs text-zinc-500">Khách hàng vừa đặt mua 2 cuốn sách.</p>
                          <span className="text-[10px] text-zinc-400 mt-2 block">2 phút trước</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Orders Table */}
              <div className={cn(
                "rounded-3xl border overflow-hidden",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
              )}>
                <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <h3 className="text-xl font-bold">Đơn hàng gần đây</h3>
                  <div className="flex gap-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                      <input
                        type="text"
                        placeholder="Tìm đơn hàng..."
                        className="pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                      />
                    </div>
                    <button className="p-2 border border-zinc-200 dark:border-zinc-800 rounded-xl hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                      <Filter className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                        <th className="px-6 py-4">Mã đơn</th>
                        <th className="px-6 py-4">Khách hàng</th>
                        <th className="px-6 py-4">Ngày đặt</th>
                        <th className="px-6 py-4">Tổng cộng</th>
                        <th className="px-6 py-4">Trạng thái</th>
                        <th className="px-6 py-4">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                      {orders.map((order) => (
                        <tr key={order.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                          <td className="px-6 py-4 text-sm font-bold">
                            <div className="flex flex-col gap-1">
                              <span>#{order.id}</span>
                              {order.isPreOrder && (
                                <span className="px-2 py-0.5 bg-blue-500 text-white text-[8px] font-bold uppercase tracking-wider rounded flex items-center gap-1 w-fit">
                                  <Clock className="w-2 h-2" /> Đặt trước
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 text-sm">{order.customerName}</td>
                          <td className="px-6 py-4 text-sm text-zinc-500">{order.date}</td>
                          <td className="px-6 py-4 text-sm font-bold text-orange-600">{formatCurrency(order.total)}</td>
                          <td className="px-6 py-4">
                            <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 w-fit", getStatusColor(order.status))}>
                              {getStatusIcon(order.status)}
                              {order.status}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                              <button 
                                onClick={() => setViewingOrder(order)}
                                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 rounded-lg transition-colors"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={() => handleDeleteOrder(order.id)}
                                className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="p-6 bg-zinc-50 dark:bg-zinc-800/50 text-center">
                  <button className="text-sm font-bold text-orange-600 hover:underline">Xem tất cả đơn hàng</button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'products' && (
            <div className={cn(
              "p-8 rounded-3xl border",
              isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
            )}>
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-bold">Quản lý sản phẩm</h2>
                <button 
                  onClick={() => setIsAddingBook(true)}
                  className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20"
                >
                  <Plus className="w-5 h-5" /> Thêm sản phẩm
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Sản phẩm</th>
                      <th className="px-6 py-4">Thể loại</th>
                      <th className="px-6 py-4">Giá</th>
                      <th className="px-6 py-4">Đánh giá</th>
                      <th className="px-6 py-4">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {books.map((book) => (
                      <tr key={book.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <img src={book.image} alt={book.title} className="w-10 h-14 object-cover rounded-lg" referrerPolicy="no-referrer" />
                            <div>
                              <p className="text-sm font-bold line-clamp-1">{book.title}</p>
                              <p className="text-xs text-zinc-500">{book.author}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {book.genre}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm font-bold text-orange-600">{formatCurrency(book.price)}</td>
                        <td className="px-6 py-4 text-sm">{book.rating} ⭐</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => setEditingBook(book)}
                              className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteBook(book.id)}
                              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'customers' && (
            <div className={cn(
              "p-8 rounded-3xl border",
              isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
            )}>
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-bold">Quản lý người dùng</h2>
                <div className="flex gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="Tìm người dùng..."
                      className="pl-10 pr-4 py-2 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-orange-600/20"
                    />
                  </div>
                  <button 
                    onClick={() => setIsAddingUser(true)}
                    className="px-6 py-2 bg-orange-600 text-white rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20"
                  >
                    <Plus className="w-4 h-4" /> Thêm mới
                  </button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Người dùng</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Vai trò</th>
                      <th className="px-6 py-4">Tài khoản chủ</th>
                      <th className="px-6 py-4">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-orange-600/10 flex items-center justify-center overflow-hidden">
                              {user.avatar ? (
                                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                              ) : (
                                <Users className="w-4 h-4 text-orange-600" />
                              )}
                            </div>
                            <div className="flex flex-col">
                              <span className="text-sm font-bold">{user.name}</span>
                              {user.isHost && (
                                <span className="text-[8px] text-orange-600 font-bold uppercase tracking-wider flex items-center gap-1">
                                  <Shield className="w-2 h-2" /> Tài khoản chủ
                                </span>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-zinc-500">{user.email}</td>
                        <td className="px-6 py-4">
                          <span className={cn(
                            "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                            user.role === 'admin' ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400" : "bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-400"
                          )}>
                            {user.role === 'admin' ? 'Quản trị viên' : 'Khách hàng'}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {user.isHost ? (
                            <span className="flex items-center gap-1 text-green-600 text-xs font-bold">
                              <ShieldCheck className="w-4 h-4" /> Đã kích hoạt
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-zinc-400 text-xs font-bold">
                              <Shield className="w-4 h-4" /> Chưa kích hoạt
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => setEditingUser(user)}
                              className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 rounded-lg transition-colors"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(user.id)}
                              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'discounts' && (
            <div className={cn(
              "p-8 rounded-3xl border",
              isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
            )}>
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-2xl font-bold">Quản lý mã giảm giá</h2>
                  <p className="text-sm text-zinc-500 mt-1">Tạo và quản lý các chương trình khuyến mãi của cửa hàng</p>
                </div>
                <button 
                  onClick={() => setIsAddingDiscount(true)}
                  className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20"
                >
                  <Plus className="w-5 h-5" /> Thêm mã mới
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-separate border-spacing-y-2">
                  <thead>
                    <tr className="text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-2">Mã giảm giá</th>
                      <th className="px-6 py-2">Mức giảm</th>
                      <th className="px-6 py-2">Mô tả chi tiết</th>
                      <th className="px-6 py-2">Ngày hết hạn</th>
                      <th className="px-6 py-2 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="space-y-2">
                    {discounts.map((discount) => (
                      <tr 
                        key={discount.id} 
                        className={cn(
                          "group transition-all duration-200",
                          isDarkMode ? "hover:bg-zinc-800/50" : "hover:bg-zinc-50"
                        )}
                      >
                        <td className="px-6 py-4 rounded-l-2xl border-y border-l border-transparent group-hover:border-zinc-100 dark:group-hover:border-zinc-800">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                              <Tag className="w-4 h-4 text-orange-600" />
                            </div>
                            <span className="text-sm font-bold tracking-wider">{discount.code}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 border-y border-transparent group-hover:border-zinc-100 dark:group-hover:border-zinc-800">
                          <div className="flex items-center gap-1 text-green-600 font-bold">
                            <Percent className="w-4 h-4" />
                            <span>{discount.percentage}%</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 border-y border-transparent group-hover:border-zinc-100 dark:group-hover:border-zinc-800">
                          <p className="text-sm text-zinc-500 max-w-xs truncate">{discount.description}</p>
                        </td>
                        <td className="px-6 py-4 border-y border-transparent group-hover:border-zinc-100 dark:group-hover:border-zinc-800">
                          <div className="flex items-center gap-2 text-sm text-zinc-500">
                            <Clock className="w-4 h-4" />
                            <span>{discount.expiryDate}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 rounded-r-2xl border-y border-r border-transparent group-hover:border-zinc-100 dark:group-hover:border-zinc-800 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button 
                              onClick={() => handleDeleteDiscount(discount.id)}
                              className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors"
                              title="Xóa mã giảm giá"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {discounts.length === 0 && (
                <div className="py-20 text-center">
                  <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Tag className="w-8 h-8 text-zinc-400" />
                  </div>
                  <h3 className="text-lg font-bold">Chưa có mã giảm giá nào</h3>
                  <p className="text-zinc-500">Bắt đầu tạo mã giảm giá để thu hút khách hàng.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'news' && (
            <div className={cn(
              "p-8 rounded-3xl border",
              isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm"
            )}>
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-bold">Quản lý tin tức</h2>
                <button className="px-6 py-3 bg-orange-600 text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20">
                  <Plus className="w-5 h-5" /> Thêm tin tức
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-zinc-800/50 text-zinc-500 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-6 py-4">Tin tức</th>
                      <th className="px-6 py-4">Danh mục</th>
                      <th className="px-6 py-4">Ngày đăng</th>
                      <th className="px-6 py-4">Tác giả</th>
                      <th className="px-6 py-4">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                    {[
                      { id: '1', title: 'EduHouse chính thức khai trương...', date: '2024-03-20', author: 'Admin', category: 'Sự kiện' },
                      { id: '2', title: 'Top 10 cuốn sách kỹ năng sống...', date: '2024-03-18', author: 'Minh Thư', category: 'Review Sách' },
                    ].map((news) => (
                      <tr key={news.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/30 transition-colors">
                        <td className="px-6 py-4">
                          <p className="text-sm font-bold line-clamp-1">{news.title}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-wider">
                            {news.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-zinc-500">{news.date}</td>
                        <td className="px-6 py-4 text-sm font-bold">{news.author}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 rounded-lg transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 rounded-lg transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Add Discount Modal */}
      <AnimatePresence>
        {isAddingDiscount && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingDiscount(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-lg p-8 rounded-[40px] border shadow-2xl overflow-hidden",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Thêm mã giảm giá mới</h2>
                <button 
                  onClick={() => setIsAddingDiscount(false)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSaveDiscount} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Mã giảm giá</label>
                  <input
                    required
                    type="text"
                    placeholder="VD: EDUHOUSE2024"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all uppercase",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Phần trăm giảm (10% - 90%)</label>
                  <div className="relative">
                    <input
                      required
                      type="number"
                      min="10"
                      max="90"
                      placeholder="VD: 20"
                      className={cn(
                        "w-full pl-4 pr-10 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                    <Percent className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Mô tả</label>
                  <input
                    required
                    type="text"
                    placeholder="VD: Giảm giá cho khách hàng mới"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Ngày hết hạn</label>
                  <input
                    required
                    type="date"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <button
                  disabled={isSaving}
                  type="submit"
                  className="w-full py-4 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all disabled:opacity-50 shadow-lg shadow-orange-600/20"
                >
                  {isSaving ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-5 h-5" /> Lưu mã giảm giá
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {isAddingBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAddingBook(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-2xl p-8 rounded-[40px] border shadow-2xl overflow-hidden",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Thêm sản phẩm mới</h2>
                <button 
                  onClick={() => setIsAddingBook(false)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSaveBook} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Tên sách</label>
                    <input
                      required
                      type="text"
                      placeholder="VD: Nhà giả kim"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Tác giả</label>
                    <input
                      required
                      type="text"
                      placeholder="VD: Paulo Coelho"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Giá (₫)</label>
                    <input
                      required
                      type="number"
                      placeholder="VD: 120000"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Thể loại</label>
                    <select
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    >
                      <option>Kinh tế</option>
                      <option>Tâm lý</option>
                      <option>Văn học</option>
                      <option>Kỹ năng</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Link hình ảnh</label>
                  <input
                    required
                    type="url"
                    placeholder="https://example.com/image.jpg"
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Mô tả</label>
                  <textarea
                    rows={4}
                    placeholder="Nhập mô tả chi tiết về cuốn sách..."
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all resize-none",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setIsAddingBook(false)}
                    className={cn(
                      "flex-1 py-4 rounded-2xl font-bold transition-all",
                      isDarkMode ? "bg-zinc-800 hover:bg-zinc-700" : "bg-zinc-100 hover:bg-zinc-200"
                    )}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Plus className="w-5 h-5" /> Thêm sản phẩm
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Product Modal */}
      <AnimatePresence>
        {editingBook && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setEditingBook(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-2xl p-8 rounded-[40px] border shadow-2xl overflow-hidden",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">Chỉnh sửa sản phẩm</h2>
                <button 
                  onClick={() => setEditingBook(null)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSaveBook} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Tên sách</label>
                    <input
                      required
                      type="text"
                      defaultValue={editingBook.title}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Tác giả</label>
                    <input
                      required
                      type="text"
                      defaultValue={editingBook.author}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Giá (₫)</label>
                    <input
                      required
                      type="number"
                      defaultValue={editingBook.price}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Thể loại</label>
                    <select
                      defaultValue={editingBook.genre}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    >
                      <option>Kinh tế</option>
                      <option>Tâm lý</option>
                      <option>Văn học</option>
                      <option>Kỹ năng</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Mô tả</label>
                  <textarea
                    rows={4}
                    defaultValue={editingBook.description}
                    className={cn(
                      "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all resize-none",
                      isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                    )}
                  />
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => setEditingBook(null)}
                    className={cn(
                      "flex-1 py-4 rounded-2xl font-bold transition-all",
                      isDarkMode ? "bg-zinc-800 hover:bg-zinc-700" : "bg-zinc-100 hover:bg-zinc-200"
                    )}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-5 h-5" /> Lưu thay đổi
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit User Modal */}
      <AnimatePresence>
        {(editingUser || isAddingUser) && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => { setEditingUser(null); setIsAddingUser(false); }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-md p-8 rounded-[40px] border shadow-2xl overflow-hidden",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold">{editingUser ? 'Chỉnh sửa người dùng' : 'Thêm người dùng mới'}</h2>
                <button 
                  onClick={() => { setEditingUser(null); setIsAddingUser(false); }}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <form onSubmit={handleSaveUser} className="space-y-6">
                <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Họ và tên</label>
                    <input
                      name="name"
                      defaultValue={editingUser?.name}
                      placeholder="Nguyễn Văn A"
                      required
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Email</label>
                    <input
                      name="email"
                      type="email"
                      defaultValue={editingUser?.email}
                      placeholder="vana@gmail.com"
                      required
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Số điện thoại</label>
                    <input
                      name="phone"
                      defaultValue={editingUser?.phone}
                      placeholder="0123 456 789"
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Địa chỉ</label>
                    <input
                      name="address"
                      defaultValue={editingUser?.address}
                      placeholder="Số 1, Đường X, Quận Y..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">URL Ảnh đại diện</label>
                    <input
                      name="avatar"
                      defaultValue={editingUser?.avatar}
                      placeholder="https://..."
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-zinc-500">Vai trò</label>
                    <select
                      name="role"
                      defaultValue={editingUser?.role || 'customer'}
                      className={cn(
                        "w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-orange-600/20 transition-all",
                        isDarkMode ? "bg-zinc-800 border-zinc-700" : "bg-zinc-50 border-zinc-200"
                      )}
                    >
                      <option value="customer">Khách hàng</option>
                      <option value="admin">Quản trị viên</option>
                    </select>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl border border-zinc-100 dark:border-zinc-800">
                    <div className="flex items-center gap-3">
                      <Shield className="w-5 h-5 text-orange-600" />
                      <div>
                        <p className="text-sm font-bold">Tài khoản chủ (Host)</p>
                        <p className="text-[10px] text-zinc-500">Cho phép quản lý sản phẩm</p>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        name="isHost"
                        type="checkbox" 
                        defaultChecked={editingUser?.isHost} 
                        className="sr-only peer" 
                      />
                      <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-orange-600"></div>
                    </label>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button
                    type="button"
                    onClick={() => { setEditingUser(null); setIsAddingUser(false); }}
                    className={cn(
                      "flex-1 py-4 rounded-2xl font-bold transition-all",
                      isDarkMode ? "bg-zinc-800 hover:bg-zinc-700" : "bg-zinc-100 hover:bg-zinc-200"
                    )}
                  >
                    Hủy
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="flex-1 py-4 bg-orange-600 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-lg shadow-orange-600/20 disabled:opacity-50"
                  >
                    {isSaving ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Save className="w-5 h-5" /> {editingUser ? 'Lưu thay đổi' : 'Thêm người dùng'}
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* Order Details Modal */}
      <AnimatePresence>
        {viewingOrder && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setViewingOrder(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-2xl p-8 rounded-[40px] border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="flex justify-between items-center mb-8 shrink-0">
                <div>
                  <h2 className="text-2xl font-bold">Chi tiết đơn hàng</h2>
                  <p className="text-sm text-zinc-500">Mã đơn: #{viewingOrder.id}</p>
                </div>
                <button 
                  onClick={() => setViewingOrder(null)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar space-y-8">
                {/* Status & Date */}
                <div className="flex flex-wrap gap-4 items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-2xl">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-zinc-400" />
                    <span className="text-sm font-medium">{viewingOrder.date}</span>
                  </div>
                  <span className={cn("px-3 py-1 rounded-full text-[10px] font-bold flex items-center gap-1", getStatusColor(viewingOrder.status))}>
                    {getStatusIcon(viewingOrder.status)}
                    {viewingOrder.status}
                  </span>
                </div>

                {/* Items */}
                <div className="space-y-4">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Sản phẩm ({viewingOrder.items?.length || 0})</h3>
                  <div className="space-y-3">
                    {viewingOrder.items?.map((item, idx) => (
                      <div key={idx} className="flex justify-between items-center py-3 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
                        <div className="flex items-center gap-4">
                          <img src={item.image} alt={item.title} className="w-12 h-16 object-cover rounded-lg shadow-sm" referrerPolicy="no-referrer" />
                          <div>
                            <p className="text-sm font-bold">{item.title}</p>
                            <p className="text-xs text-zinc-500">{item.author}</p>
                            <p className="text-xs font-medium mt-1">Số lượng: {item.quantity}</p>
                          </div>
                        </div>
                        <p className="text-sm font-bold text-orange-600">{formatCurrency(item.price * item.quantity)}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Shipping Info */}
                {viewingOrder.shippingInfo && (
                  <div className="space-y-4">
                    <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500">Thông tin nhận hàng</h3>
                    <div className={cn(
                      "p-6 rounded-3xl space-y-4",
                      isDarkMode ? "bg-zinc-800/50" : "bg-zinc-50"
                    )}>
                      <div className="flex items-start gap-3">
                        <UserIcon className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Người nhận</p>
                          <p className="font-bold">{viewingOrder.shippingInfo.fullName}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Số điện thoại</p>
                          <p className="font-bold">{viewingOrder.shippingInfo.phone}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                        <div>
                          <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Địa chỉ</p>
                          <p className="font-bold">{viewingOrder.shippingInfo.address}</p>
                        </div>
                      </div>
                      {viewingOrder.shippingInfo.note && (
                        <div className="flex items-start gap-3">
                          <Clock className="w-5 h-5 text-orange-600 shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Ghi chú</p>
                            <p className="text-sm italic">"{viewingOrder.shippingInfo.note}"</p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Total */}
                <div className="pt-6 border-t border-zinc-100 dark:border-zinc-800 flex justify-between items-center shrink-0">
                  <span className="text-lg font-bold">Tổng thanh toán</span>
                  <span className="text-2xl font-bold text-orange-600">{formatCurrency(viewingOrder.total)}</span>
                </div>
              </div>

              <div className="mt-8 shrink-0">
                <button
                  onClick={() => setViewingOrder(null)}
                  className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-2xl font-bold hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white dark:hover:text-white transition-all"
                >
                  Đóng
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteConfirm && (
          <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteConfirm(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className={cn(
                "relative w-full max-w-sm p-8 rounded-[40px] border shadow-2xl text-center",
                isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100"
              )}
            >
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <AlertTriangle className="w-10 h-10 text-red-600" />
              </div>
              
              <h2 className="text-2xl font-bold mb-2">Xác nhận xóa</h2>
              <p className="text-zinc-500 text-sm mb-8">
                Bạn có chắc chắn muốn xóa <span className="font-bold text-zinc-900 dark:text-white">"{deleteConfirm.title}"</span>? 
                Hành động này không thể hoàn tác.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteConfirm(null)}
                  className={cn(
                    "flex-1 py-4 rounded-2xl font-bold transition-all",
                    isDarkMode ? "bg-zinc-800 hover:bg-zinc-700" : "bg-zinc-100 hover:bg-zinc-200"
                  )}
                >
                  Hủy
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="flex-1 py-4 bg-red-600 text-white rounded-2xl font-bold hover:bg-red-700 transition-all shadow-lg shadow-red-600/20"
                >
                  Xóa ngay
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
