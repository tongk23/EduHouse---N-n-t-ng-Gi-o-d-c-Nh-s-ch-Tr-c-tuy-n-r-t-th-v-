import { Heart, ShoppingCart, Star, Clock } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Book } from '../types';
import { cn, formatCurrency } from '../lib/utils';

interface BookCardProps {
  book: Book;
  onAddToCart: (book: Book) => void;
  onToggleWishlist: (book: Book) => void;
  isWishlisted: boolean;
  isDarkMode: boolean;
  key?: string | number;
}

export default function BookCard({ book, onAddToCart, onToggleWishlist, isWishlisted, isDarkMode }: BookCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8 }}
      className={cn(
        "group relative flex flex-col rounded-2xl border transition-all duration-300 overflow-hidden",
        isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-zinc-100 shadow-sm hover:shadow-xl"
      )}
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {book.isNew && (
          <span className="px-2 py-1 bg-green-500 text-white text-[10px] font-bold uppercase tracking-wider rounded">Mới</span>
        )}
        {book.isBestseller && (
          <span className="px-2 py-1 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider rounded">Bán chạy</span>
        )}
        {book.isComingSoon && (
          <span className="px-2 py-1 bg-blue-500 text-white text-[10px] font-bold uppercase tracking-wider rounded">Sắp có</span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        onClick={() => onToggleWishlist(book)}
        className={cn(
          "absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all duration-300",
          isWishlisted ? "bg-red-500 text-white" : "bg-white/80 dark:bg-zinc-800/80 text-zinc-400 hover:text-red-500"
        )}
      >
        <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
      </button>

      {/* Image Container */}
      <Link to={`/book/${book.id}`} className="relative aspect-[2/3] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img
          src={book.image}
          alt={book.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors duration-300" />
        
        {book.isComingSoon && (
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <button
              onClick={(e) => {
                e.preventDefault();
                onAddToCart(book);
              }}
              className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold text-sm shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 flex items-center gap-2 hover:bg-blue-700 active:scale-95"
            >
              <Clock className="w-4 h-4" /> Đặt trước ngay
            </button>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <div className="mb-1">
          <span className="text-[10px] font-bold text-orange-600 uppercase tracking-widest">{book.genre}</span>
        </div>
        <Link to={`/book/${book.id}`} className="mb-1">
          <h3 className="text-sm font-bold line-clamp-2 hover:text-orange-600 transition-colors">{book.title}</h3>
        </Link>
        <p className="text-xs text-zinc-500 mb-3">{book.author}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-3 h-3",
                  i < Math.floor(book.rating) ? "text-yellow-400 fill-current" : "text-zinc-300"
                )}
              />
            ))}
          </div>
          <span className="text-[10px] font-medium text-zinc-400">({book.reviews})</span>
        </div>

        {/* Price & Action */}
        <div className="mt-auto flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-sm font-bold text-orange-600">{formatCurrency(book.price)}</span>
            {book.oldPrice && (
              <span className="text-[10px] text-zinc-400 line-through">{formatCurrency(book.oldPrice)}</span>
            )}
          </div>
          <button
            onClick={() => onAddToCart(book)}
            className={cn(
              "px-3 py-2 text-xs font-bold rounded-xl transition-all duration-300 flex items-center gap-2",
              book.isComingSoon 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-orange-600 dark:hover:bg-orange-600 hover:text-white dark:hover:text-white"
            )}
          >
            {book.isComingSoon ? (
              <>
                <Clock className="w-4 h-4" /> Đặt trước
              </>
            ) : (
              <>
                <ShoppingCart className="w-4 h-4" /> Mua ngay
              </>
            )}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
