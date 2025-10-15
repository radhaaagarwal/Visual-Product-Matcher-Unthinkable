# 🔍 Visual Product Matcher

> An intelligent web application that finds visually similar products using image recognition technology
<img width="1391" height="784" alt="Screenshot 2025-10-15 at 7 41 00 PM" src="https://github.com/user-attachments/assets/0e455266-1ce6-4912-8c62-3cfa7634094f" />



## 📋 Overview

Visual Product Matcher is a web application that helps users discover visually similar products by uploading images or providing image URLs. Using advanced image recognition algorithms, the application analyzes uploaded images and returns a curated list of similar products from a comprehensive product database.

## ✨ Features

### Core Functionality
- **🖼️ Dual Image Input Methods**
  - Direct file upload support (JPEG, PNG, WebP)
  - URL-based image input
  - Drag-and-drop interface for enhanced UX

- **🔎 Smart Search Results**
  - Real-time similarity matching
  - Visual product grid display
  - Similarity score indicators
  - Product metadata (name, category, price)

- **🎯 Advanced Filtering**
  - Filter by similarity score threshold
  - Category-based filtering
  - Price range filters
  - Sort by relevance or similarity

- **📱 Responsive Design**
  - Mobile-first approach
  - Tablet and desktop optimized
  - Touch-friendly interface
  - Progressive web app capabilities

- **⚡ Enhanced User Experience**
  - Loading states and skeletons
  - Error handling with user-friendly messages
  - Image preview before search
  - Quick search suggestions

## 🗄️ Product Database

- **50+ Products** with high-quality images
- Diverse categories including:
  - Electronics
  - Fashion & Apparel
  - Home & Kitchen
  - Sports & Outdoors
  - Beauty & Personal Care
- Each product includes:
  - Product name
  - Category
  - Price
  - Product description
  - High-resolution image URL

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first styling
- **Shadcn/ui** - Component library
- **Lucide React** - Icon library

### Image Processing & ML
- **TensorFlow.js** - Browser-based ML
- **MobileNet** - Pre-trained image classification model
- **Cosine Similarity** - Feature vector comparison

### State Management & Data
- **React Query (TanStack Query)** - Server state management
- **Zustand** / **React Context** - Client state management
- **LocalStorage** - Search history persistence

### Deployment & Hosting
- **Lovable.dev** - Primary hosting platform
- **Vercel/Netlify** (alternative options)
- **GitHub Pages** - Documentation hosting

## 🚀 Getting Started

### Prerequisites
```bash
Node.js >= 18.0.0
npm >= 9.0.0 or yarn >= 1.22.0
```

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/radhaaagarwal/Visual-Product-Matcher-Unthinkable.git
cd Visual-Product-Matcher-Unthinkable
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
cp .env.example .env
```

Add your configuration:
```env
VITE_API_BASE_URL=your_api_url
VITE_IMAGE_API_KEY=your_image_api_key (if using external service)
```

4. **Run development server**
```bash
npm run dev
# or
yarn dev
```

Visit `http://localhost:5173` to see the application running.

### Build for Production

```bash
npm run build
# or
yarn build
```

The optimized build will be in the `dist/` directory.

## 📖 Usage Guide

### Basic Workflow

1. **Upload an Image**
   - Click the upload button or drag-and-drop an image
   - Alternatively, paste an image URL

2. **View Results**
   - Wait for the analysis to complete (typically 1-3 seconds)
   - Browse through visually similar products

3. **Filter & Refine**
   - Adjust similarity threshold using the slider
   - Apply category or price filters
   - Sort results by relevance

4. **Product Details**
   - Click on any product card for detailed information
   - View product specifications and pricing

## 🧠 Technical Approach

### Image Similarity Algorithm

The application uses a multi-step approach for finding similar products:

1. **Feature Extraction**
   - Load uploaded image into TensorFlow.js
   - Extract feature vectors using pre-trained MobileNet model
   - Generate 1024-dimensional embedding

2. **Similarity Calculation**
   - Compare uploaded image features with product database embeddings
   - Calculate cosine similarity scores
   - Rank products by similarity (0-100%)

3. **Result Optimization**
   - Filter out low-confidence matches (< 40% similarity)
   - Apply user-defined filters
   - Return top 20 most similar products

### Performance Optimizations

- **Lazy Loading**: Images loaded on-demand
- **Debouncing**: URL input debounced to reduce API calls
- **Caching**: Previously computed embeddings cached
- **Code Splitting**: Route-based code splitting
- **Image Optimization**: WebP format with responsive sizing

## 📁 Project Structure

```
Visual-Product-Matcher-Unthinkable/
├── src/
│   ├── components/          # React components
│   │   ├── ImageUpload/    # Upload interface
│   │   ├── SearchResults/  # Results grid
│   │   ├── FilterPanel/    # Filter controls
│   │   └── ProductCard/    # Product display
│   ├── hooks/              # Custom React hooks
│   ├── lib/                # Utility functions
│   │   ├── imageProcessing.ts
│   │   └── similarity.ts
│   ├── data/               # Product database
│   │   └── products.json
│   ├── types/              # TypeScript types
│   ├── App.tsx             # Root component
│   └── main.tsx           # Entry point
├── public/                 # Static assets
├── tests/                  # Test files
├── .env.example           # Environment template
├── package.json
├── vite.config.ts
└── README.md
```

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## 🔧 Configuration

### Adjusting Similarity Threshold

Edit `src/config/search.ts`:
```typescript
export const SEARCH_CONFIG = {
  minSimilarityScore: 40,  // Minimum similarity percentage
  maxResults: 20,           // Maximum products returned
  imageMaxSize: 5 * 1024 * 1024,  // 5MB max file size
};
```

### Adding Products

Add products to `src/data/products.json`:
```json
{
  "id": "unique-id",
  "name": "Product Name",
  "category": "Category",
  "price": 99.99,
  "imageUrl": "https://example.com/image.jpg",
  "description": "Product description"
}
```



## 📝 Brief Technical Write-up

This Visual Product Matcher leverages TensorFlow.js and the MobileNet model for client-side image analysis, eliminating server costs while maintaining privacy. When users upload images, MobileNet extracts 1024-dimensional feature vectors representing visual characteristics. These vectors are compared against pre-computed embeddings of 50+ products using cosine similarity, generating match scores from 0-100%.

The frontend uses React with TypeScript for type safety and maintainability. Tailwind CSS and Shadcn/ui provide a polished, responsive interface that works seamlessly across devices. State management combines React Query for server state and Context API for UI state, ensuring optimal performance.

Key technical decisions include browser-based ML processing for zero backend costs, aggressive caching of embeddings to improve response times, and lazy loading of images to reduce initial load. The application handles errors gracefully with fallback UI states and provides real-time feedback during processing.

The product database uses a JSON structure for simplicity but can easily scale to a real database. All image processing happens client-side, making the app privacy-friendly and cost-effective. The modular architecture allows easy feature additions like category-specific models or user preference learning.




⭐ If you find this project useful, please consider giving it a star!

**Made with ❤️ for the [Company Name] Technical Assessment**
