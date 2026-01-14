import { useEffect, useState } from "react";
import { Button } from "../components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../components/ui/table";

import {
  Plus,
  Edit,
  Trash2,
  LogOut,
  FileX,
  FileText,
  ChevronDown,
  Filter,
  Search,
  Inbox,
} from "lucide-react";
import ProductDialog from "../components/ProductDialog";
import api from "../lib/api";
import { useNavigate } from "react-router-dom";
import type { Product } from "../types/Product";
import { toast } from "react-toastify";

const FILE_BASE_URL = import.meta.env.VITE_FILE_BASE_URL;
/* ---------------------------------------------
   🔥 EXPANDED MOCK DATA (10 SAMPLE PRODUCTS)
--------------------------------------------- */
const MOCK_PRODUCTS: Product[] = [
  // Existing Caps/Tabs
  {
    _id: "1",
    name: "Paracetamol",
    genericName: "Acetaminophen",
    strength: "500mg",
    packSize: "10 tablets",
    description: "Pain reliever & fever reducer",
    pdfFiles: "/mock/coa/paracetamol.pdf",
    category: "Caps/Tabs",
  },
  {
    _id: "2",
    name: "Amoxicillin",
    genericName: "Amoxicillin Trihydrate",
    strength: "250mg",
    packSize: "15 capsules",
    description: "Antibiotic for infections",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "3",
    name: "Vitamin C",
    genericName: "Ascorbic Acid",
    strength: "1000mg",
    packSize: "20 tablets",
    description: "Immunity booster",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "4",
    name: "Azithromycin",
    genericName: "Azithromycin",
    strength: "500mg",
    packSize: "3 tablets",
    description: "Antibiotic for bacterial infections",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "5",
    name: "Metformin",
    genericName: "Metformin Hydrochloride",
    strength: "850mg",
    packSize: "15 tablets",
    description: "Diabetes medicine",
    pdfFiles: "/mock/coa/metformin.pdf",
    category: "Caps/Tabs",
  },
  {
    _id: "6",
    name: "Ibuprofen",
    genericName: "Ibuprofen",
    strength: "400mg",
    packSize: "10 tablets",
    description: "Pain reliever & anti-inflammatory",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "7",
    name: "Doxycycline",
    genericName: "Doxycycline Hyclate",
    strength: "100mg",
    packSize: "10 capsules",
    description: "Broad-spectrum antibiotic",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "8",
    name: "Cetirizine",
    genericName: "Cetirizine Hydrochloride",
    strength: "10mg",
    packSize: "15 tablets",
    description: "Anti-allergy medication",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "9",
    name: "Pantoprazole",
    genericName: "Pantoprazole Sodium",
    strength: "40mg",
    packSize: "14 tablets",
    description: "Acidity & GERD relief",
    pdfFiles: "",
    category: "Caps/Tabs",
  },
  {
    _id: "10",
    name: "Zinc Sulphate",
    genericName: "Zinc",
    strength: "50mg",
    packSize: "10 tablets",
    description: "Zinc supplement",
    pdfFiles: "",
    category: "Caps/Tabs",
  },

  // New Injectables
  {
    _id: "11",
    name: "Ceftriaxone Injection",
    genericName: "Ceftriaxone Sodium",
    strength: "1g",
    packSize: "1 vial",
    description: "Third-generation cephalosporin antibiotic",
    pdfFiles: "/mock/coa/ceftriaxone.pdf",
    category: "Injectables",
  },
  {
    _id: "12",
    name: "Diclofenac Injection",
    genericName: "Diclofenac Sodium",
    strength: "75mg/3ml",
    packSize: "5 ampoules",
    description: "NSAID for acute pain and inflammation",
    pdfFiles: "",
    category: "Injectables",
  },
  {
    _id: "13",
    name: "Gentamicin Injection",
    genericName: "Gentamicin Sulphate",
    strength: "80mg/2ml",
    packSize: "10 ampoules",
    description: "Aminoglycoside antibiotic",
    pdfFiles: "",
    category: "Injectables",
  },
  {
    _id: "14",
    name: "Vitamin B-Complex Injection",
    genericName: "B1, B6, B12",
    strength: "Various",
    packSize: "5 ampoules",
    description: "Nutritional supplement injection",
    pdfFiles: "",
    category: "Injectables",
  },

  // New Eye-Drops
  {
    _id: "15",
    name: "Moxifloxacin Eye Drops",
    genericName: "Moxifloxacin HCl",
    strength: "0.5% w/v",
    packSize: "5ml bottle",
    description: "Antibiotic eye drops for conjunctivitis",
    pdfFiles: "/mock/coa/moxifloxacin-eye.pdf",
    category: "Eye-Drops",
  },
  {
    _id: "16",
    name: "Timolol Eye Drops",
    genericName: "Timolol Maleate",
    strength: "0.5%",
    packSize: "5ml bottle",
    description: "Beta-blocker for glaucoma",
    pdfFiles: "",
    category: "Eye-Drops",
  },
  {
    _id: "17",
    name: "Carboxymethylcellulose Eye Drops",
    genericName: "CMC",
    strength: "0.5%",
    packSize: "10ml bottle",
    description: "Lubricating drops for dry eyes",
    pdfFiles: "",
    category: "Eye-Drops",
  },

  // New Ointment
  {
    _id: "18",
    name: "Mupirocin Ointment",
    genericName: "Mupirocin",
    strength: "2%",
    packSize: "5g tube",
    description: "Topical antibiotic for skin infections",
    pdfFiles: "",
    category: "Ointment",
  },
  {
    _id: "19",
    name: "Clobetasol Ointment",
    genericName: "Clobetasol Propionate",
    strength: "0.05%",
    packSize: "15g tube",
    description: "Potent corticosteroid for skin conditions",
    pdfFiles: "",
    category: "Ointment",
  },
  {
    _id: "20",
    name: "Silver Sulfadiazine Cream",
    genericName: "Silver Sulfadiazine",
    strength: "1%",
    packSize: "20g tube",
    description: "Antibacterial cream for burns",
    pdfFiles: "/mock/coa/silver-sulfadiazine.pdf",
    category: "Ointment",
  },

  // New Cosmetics
  {
    _id: "21",
    name: "Moisturizing Face Cream",
    genericName: "With Aloe Vera & Vitamin E",
    strength: "",
    packSize: "50g jar",
    description: "Daily hydrating cream for all skin types",
    pdfFiles: "",
    category: "Cosmetics",
  },
  {
    _id: "22",
    name: "Sunscreen Lotion SPF 50",
    genericName: "Broad Spectrum UVA/UVB",
    strength: "SPF 50",
    packSize: "100ml tube",
    description: "Water-resistant sun protection",
    pdfFiles: "",
    category: "Cosmetics",
  },
  {
    _id: "23",
    name: "Anti-Acne Gel",
    genericName: "With Salicylic Acid",
    strength: "2%",
    packSize: "15g tube",
    description: "Clears acne and prevents breakouts",
    pdfFiles: "",
    category: "Cosmetics",
  },
];

export default function Inventory() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [strengthFilter, setStrengthFilter] = useState("");
  const [genericFilter, setGenericFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState(""); // 🔴 NEW: Category filter state
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Pagination
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | undefined>(
    undefined
  );
  const navigate = useNavigate();

  /* ---------------------------------------------
     🔥 Load API OR Mock
  --------------------------------------------- */
  const loadProducts = async () => {
    try {
      const res = await api.get("/products");

      if (Array.isArray(res.data) && res.data.length > 0) {
        setProducts(res.data);
        console.log(`✅ Fetched ${res.data.length} products from backend:`);

        // Log each product's details
        res.data.forEach((product: any, index: number) => {
          console.log(`Product ${index + 1}:`, product);
        });
      } else {
        setProducts(MOCK_PRODUCTS);
        console.log("⚠️ No products returned from backend, using mock data");
      }
    } catch (err) {
      console.error(
        "❌ Error fetching products, falling back to mock data",
        err
      );
      setProducts(MOCK_PRODUCTS);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  /* ---------------------------------------------
    🔍 Filtering Logic (now includes category)
  --------------------------------------------- */
  const filtered = products.filter((p) => {
    const searchTerm = search.toLowerCase();

    const matchesSearch =
      p.name.toLowerCase().includes(searchTerm) ||
      (p.genericName?.toLowerCase() || "").includes(searchTerm) ||
      (p.strength?.toLowerCase() || "").includes(searchTerm);

    const matchesStrength = strengthFilter
      ? p.strength === strengthFilter
      : true;
    const matchesGeneric = genericFilter
      ? p.genericName === genericFilter
      : true;

    // 🔴 NEW: Category filter
    const matchesCategory = categoryFilter
      ? p.category === categoryFilter
      : true;

    return (
      matchesSearch && matchesStrength && matchesGeneric && matchesCategory
    );
  });

  /* ---------------------------------------------
    📄 Pagination Logic
  --------------------------------------------- */
  const start = (page - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(start, start + ITEMS_PER_PAGE);
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);

  const handleDelete = async (id: string) => {
    try {
      // Optional: custom confirm dialog instead of window.confirm
      if (!window.confirm("Delete this product?")) return;

      await api.delete(`/products/${id}`);
      toast.success("Product deleted successfully!");
      loadProducts(); // refresh list
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete product. Try again.");
    }
  };

  const handleLogout = () => {
    try {
      localStorage.removeItem("adminToken");
      toast.success("Logged out successfully!");
      navigate("/login");
    } catch (err) {
      console.error(err);
      toast.error("Failed to logout. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-4">
      <div className="max-w-7xl mx-auto">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">HealthCare Asia Inventory</h1>
          <div className="flex gap-3">
            <Button
              onClick={() => {
                setSelectedProduct(undefined);
                setDialogOpen(true);
              }}
            >
              <Plus className="w-4 h-4 mr-2" /> Add Product
            </Button>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" /> Logout
            </Button>
          </div>
        </div>

        {/* FILTER BAR */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-3">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                placeholder="Search by name/generic/strength..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="flex gap-3 flex-wrap">
              {/* Strength Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  className="appearance-none pl-10 pr-8 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                  value={strengthFilter}
                  onChange={(e) => {
                    setStrengthFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All Strengths</option>
                  {[...new Set(products.map((p) => p.strength).filter(Boolean))]
                    .sort()
                    .map((str) => (
                      <option key={str} value={str}>
                        {str}
                      </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              </div>

              {/* Generic Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  className="appearance-none pl-10 pr-8 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                  value={genericFilter}
                  onChange={(e) => {
                    setGenericFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All Generics</option>
                  {[
                    ...new Set(
                      products.map((p) => p.genericName).filter(Boolean)
                    ),
                  ]
                    .sort()
                    .map((gn) => (
                      <option key={gn} value={gn}>
                        {gn}
                      </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              </div>

              {/* 🔴 NEW: Category Filter */}
              <div className="relative">
                <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <select
                  className="appearance-none pl-10 pr-8 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all"
                  value={categoryFilter}
                  onChange={(e) => {
                    setCategoryFilter(e.target.value);
                    setPage(1);
                  }}
                >
                  <option value="">All Categories</option>
                  {[...new Set(products.map((p) => p.category))]
                    .sort()
                    .map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 pointer-events-none" />
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center">
            <p className="text-gray-700 font-medium">
              Total Products in Inventory:{" "}
              <span className="font-bold">{filtered.length}</span>
            </p>
          </div>

          {/* TABLE */}
          <div className="overflow-hidden rounded-lg border border-gray-200 mt-6">
            <Table>
              <TableHeader className="bg-gray-50">
                <TableRow>
                  <TableHead className="font-semibold text-gray-700">
                    Product Name
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    Generic
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    Strength
                  </TableHead>
               
                  {/* 🔴 NEW COLUMN */}
                  <TableHead className="font-semibold text-gray-700">
                    Category
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    COA
                  </TableHead>
                  <TableHead className="font-semibold text-gray-700">
                    Files
                  </TableHead>

                  <TableHead className="font-semibold text-gray-700">
                    Image
                  </TableHead>

                  <TableHead className="text-right font-semibold text-gray-700">
                    Actions
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginated.map((p) => (
                  <TableRow
                    key={p._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    {/* Product Name */}
                    <TableCell className="font-medium text-gray-900">
                      {p.name}
                    </TableCell>

                    {/* Generic Name */}
                    <TableCell className="text-gray-600">
                      {p.genericName || "-"}
                    </TableCell>

                    {/* Strength */}
                    <TableCell className="text-gray-600">
                      {p.strength || "-"}
                    </TableCell>


                    {/* Category */}
                    <TableCell>
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {p.category}
                      </span>
                    </TableCell>

                    {/* COA Number Column */}
                    <TableCell>
                      {p.coas && p.coas.length > 0 ? (
                        <div className="flex flex-col gap-1">
                          {p.coas.map((coa, idx) => (
                            <span
                              key={idx}
                              className="inline-flex items-center px-2 py-0.5 bg-gray-100 text-gray-700 rounded text-xs font-medium"
                            >
                              {coa.coaNumber}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">No COA</span>
                      )}
                    </TableCell>

                    {/* COA PDFs Column */}
                    <TableCell>
                      {p.coas && p.coas.length > 0 ? (
                        <div className="flex flex-col gap-1">
                          {p.coas.map((coa, idx) =>
                            coa.pdfs && coa.pdfs.length > 0 ? (
                              <div key={idx} className="flex flex-col gap-1">
                                {coa.pdfs.map((pdf, i) => (
                                  <a
                                    key={i}
                                    href={`${FILE_BASE_URL}${pdf.url}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium hover:bg-blue-100 transition-colors"
                                  >
                                    <FileText className="h-3.5 w-3.5" />
                                    {pdf.filename}
                                  </a>
                                ))}
                              </div>
                            ) : (
                              <span
                                key={idx}
                                className="inline-flex items-center gap-1 px-2 py-0.5 bg-gray-100 text-gray-500 rounded text-xs font-medium"
                              >
                                <FileX className="h-3.5 w-3.5" /> No PDF
                              </span>
                            )
                          )}
                        </div>
                      ) : (
                        <span className="text-gray-400 text-sm">No PDFs</span>
                      )}
                    </TableCell>

                    {/* Preview Image */}
                    <TableCell>
                      {p.previewImage?.url ? (
                        <img
                          src={`${FILE_BASE_URL}${p.previewImage.url}`}
                          alt={p.name}
                          onClick={() =>
                            setPreviewImage(
                              `${FILE_BASE_URL}${p.previewImage.url}`
                            )
                          }
                          className="h-10 w-10 rounded-md object-cover cursor-pointer border hover:scale-105 transition"
                        />
                      ) : (
                        <span className="text-gray-400 text-sm">No Image</span>
                      )}
                    </TableCell>

                    {/* Actions */}
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedProduct(p);
                            setDialogOpen(true);
                          }}
                          className="h-8 w-8 p-0 text-gray-600 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                          aria-label="Edit product"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleDelete(p._id)}
                          className="h-8 w-8 p-0 text-gray-600 hover:text-red-600 hover:bg-red-50 transition-colors"
                          aria-label="Delete product"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>

            {paginated.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-gray-500">
                <Inbox className="h-12 w-12 mb-3 text-gray-300" />
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            )}
          </div>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-center items-center mt-4 gap-2">
          <Button
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            variant="outline"
            size="sm"
          >
            Prev
          </Button>

          {/* Show max 7 pages centered around current */}
          {Array.from({ length: Math.min(7, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (page <= 4) {
              pageNum = i + 1;
            } else if (page >= totalPages - 3) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = page - 3 + i;
            }

            return (
              <Button
                key={pageNum}
                variant={page === pageNum ? "default" : "outline"}
                onClick={() => setPage(pageNum)}
                size="sm"
              >
                {pageNum}
              </Button>
            );
          })}

          <Button
            disabled={page === totalPages || totalPages === 0}
            onClick={() => setPage((p) => p + 1)}
            variant="outline"
            size="sm"
          >
            Next
          </Button>
        </div>
      </div>

      {/* MODAL */}
      <ProductDialog
        product={selectedProduct}
        open={dialogOpen}
        onClose={() => {
          setDialogOpen(false);
          setSelectedProduct(undefined);
        }}
        onSuccess={loadProducts}
      />
    </div>
  );
}
