import React, { useState } from 'react';
import { 
  Package, 
  Search, 
  Filter, 
  Plus, 
  Edit, 
  Trash2, 
  AlertTriangle,
  TrendingDown,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

const InventoryManagement = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Sample inventory data
  const inventory = [
    {
      id: 1,
      name: 'Foundation - Shade 3',
      brand: 'Luxury Beauty',
      category: 'makeup',
      currentStock: 5,
      minStockLevel: 10,
      maxStockLevel: 50,
      unit: 'piece',
      costPrice: 25,
      sellingPrice: 45,
      supplier: 'Beauty Supplies Co.',
      expiryDate: '2025-06-15',
      status: 'low_stock'
    },
    {
      id: 2,
      name: 'Hair Serum - Argan Oil',
      brand: 'Natural Care',
      category: 'haircare',
      currentStock: 3,
      minStockLevel: 8,
      maxStockLevel: 30,
      unit: 'ml',
      costPrice: 15,
      sellingPrice: 28,
      supplier: 'Hair Products Ltd.',
      expiryDate: '2024-12-20',
      status: 'critical'
    },
    {
      id: 3,
      name: 'Moisturizing Cream',
      brand: 'Skin Essentials',
      category: 'skincare',
      currentStock: 25,
      minStockLevel: 15,
      maxStockLevel: 60,
      unit: 'piece',
      costPrice: 20,
      sellingPrice: 35,
      supplier: 'Skincare Distributors',
      expiryDate: '2025-03-10',
      status: 'in_stock'
    },
    {
      id: 4,
      name: 'Nail Polish - Red',
      brand: 'Color Pro',
      category: 'nails',
      currentStock: 2,
      minStockLevel: 5,
      maxStockLevel: 25,
      unit: 'piece',
      costPrice: 8,
      sellingPrice: 15,
      supplier: 'Nail Art Supplies',
      expiryDate: '2026-01-30',
      status: 'critical'
    },
    {
      id: 5,
      name: 'Makeup Brushes Set',
      brand: 'Pro Tools',
      category: 'tools',
      currentStock: 15,
      minStockLevel: 10,
      maxStockLevel: 40,
      unit: 'set',
      costPrice: 30,
      sellingPrice: 55,
      supplier: 'Beauty Tools Inc.',
      expiryDate: null,
      status: 'in_stock'
    },
    {
      id: 6,
      name: 'Facial Cleanser',
      brand: 'Pure Glow',
      category: 'skincare',
      currentStock: 40,
      minStockLevel: 20,
      maxStockLevel: 80,
      unit: 'ml',
      costPrice: 12,
      sellingPrice: 22,
      supplier: 'Skincare Distributors',
      expiryDate: '2024-11-15',
      status: 'overstocked'
    }
  ];

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'makeup', label: 'Makeup' },
    { value: 'skincare', label: 'Skincare' },
    { value: 'haircare', label: 'Hair Care' },
    { value: 'nails', label: 'Nails' },
    { value: 'tools', label: 'Tools' }
  ];

  const filteredInventory = inventory.filter(item => {
    const matchesFilter = filter === 'all' || item.category === filter;
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.brand.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'low_stock':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'in_stock':
        return 'bg-green-100 text-green-800 border-green-200';
      case 'overstocked':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'critical':
        return <AlertTriangle className="h-4 w-4" />;
      case 'low_stock':
        return <TrendingDown className="h-4 w-4" />;
      case 'in_stock':
        return <Package className="h-4 w-4" />;
      case 'overstocked':
        return <TrendingUp className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      makeup: 'bg-pink-100 text-pink-800',
      skincare: 'bg-green-100 text-green-800',
      haircare: 'bg-blue-100 text-blue-800',
      nails: 'bg-purple-100 text-purple-800',
      tools: 'bg-gray-100 text-gray-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const criticalItems = inventory.filter(item => item.status === 'critical').length;
  const lowStockItems = inventory.filter(item => item.status === 'low_stock').length;
  const totalValue = inventory.reduce((sum, item) => sum + (item.currentStock * item.costPrice), 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Inventory Management</h1>
        <p className="text-gray-600">Track and manage your beauty product inventory</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Items</p>
              <p className="text-2xl font-bold text-gray-900">{inventory.length}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-xl">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Critical Stock</p>
              <p className="text-2xl font-bold text-red-600">{criticalItems}</p>
            </div>
            <div className="bg-red-100 p-3 rounded-xl">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Low Stock</p>
              <p className="text-2xl font-bold text-yellow-600">{lowStockItems}</p>
            </div>
            <div className="bg-yellow-100 p-3 rounded-xl">
              <TrendingDown className="h-6 w-6 text-yellow-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-medium">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">${totalValue.toFixed(2)}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-xl">
              <TrendingUp className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search inventory..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex space-x-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-all duration-300 flex items-center space-x-2">
              <RefreshCw className="h-5 w-5" />
              <span>Restock Alert</span>
            </button>
            <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-2 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300 flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Add Item</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInventory.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
            <div className="p-6">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-1">{item.name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{item.brand}</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(item.category)}`}>
                    {item.category.charAt(0).toUpperCase() + item.category.slice(1)}
                  </span>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border flex items-center space-x-1 ${getStatusColor(item.status)}`}>
                  {getStatusIcon(item.status)}
                  <span>{item.status.replace('_', ' ')}</span>
                </span>
              </div>

              {/* Stock Level */}
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-gray-600">Stock Level</span>
                  <span className="text-gray-900 font-medium">
                    {item.currentStock} {item.unit}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.currentStock <= item.minStockLevel 
                        ? 'bg-red-500' 
                        : item.currentStock >= item.maxStockLevel 
                        ? 'bg-blue-500' 
                        : 'bg-green-500'
                    }`}
                    style={{ 
                      width: `${Math.min((item.currentStock / item.maxStockLevel) * 100, 100)}%` 
                    }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Min: {item.minStockLevel}</span>
                  <span>Max: {item.maxStockLevel}</span>
                </div>
              </div>

              {/* Pricing */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <p className="text-xs text-gray-600">Cost Price</p>
                  <p className="text-lg font-bold text-gray-900">${item.costPrice}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600">Selling Price</p>
                  <p className="text-lg font-bold text-green-600">${item.sellingPrice}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Supplier:</span>
                  <span className="text-gray-900">{item.supplier}</span>
                </div>
                {item.expiryDate && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Expires:</span>
                    <span className={`${
                      new Date(item.expiryDate) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000)
                        ? 'text-red-600 font-medium'
                        : 'text-gray-900'
                    }`}>
                      {new Date(item.expiryDate).toLocaleDateString()}
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-gray-600">Total Value:</span>
                  <span className="text-gray-900 font-medium">
                    ${(item.currentStock * item.costPrice).toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Actions */}
              <div className="flex space-x-2">
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm font-medium">
                  View Details
                </button>
                <button className="bg-blue-100 text-blue-700 p-2 rounded-lg hover:bg-blue-200 transition-colors">
                  <Edit className="h-4 w-4" />
                </button>
                <button className="bg-red-100 text-red-700 p-2 rounded-lg hover:bg-red-200 transition-colors">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>

              {/* Restock Button for Low Stock */}
              {(item.status === 'critical' || item.status === 'low_stock') && (
                <button className="w-full mt-2 bg-gradient-to-r from-orange-500 to-red-600 text-white py-2 rounded-lg font-medium hover:from-orange-600 hover:to-red-700 transition-all duration-300">
                  Restock Now
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {filteredInventory.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No items found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filter !== 'all' 
              ? 'Try adjusting your search or filter criteria'
              : 'Start by adding your first inventory item'
            }
          </p>
          <button className="bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-lg font-semibold hover:from-rose-600 hover:to-pink-700 transition-all duration-300">
            Add New Item
          </button>
        </div>
      )}
    </div>
  );
};

export default InventoryManagement;