import { useState, useEffect, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  getPackages,
  createPackage,
  updatePackage,
  deletePackage,
} from "@/lib/api-mock";
import { useCompanyInfo } from "@/hooks/useCompanyInfo";
import type {
  Package,
  CreatePackageInput,
  PackageType,
} from "@/types/database";
import { Button } from "@/components/ui/button";
import {
  Pencil,
  Trash2,
  Plus,
  X,
  LogOut,
  Search,
  Home,
  Package as PackageIcon,
  MapPin,
  MessageSquare,
  Users,
  Settings,
} from "lucide-react";

// Types untuk Destination, Testimonial, dan Customer
interface Destination {
  id: string;
  name: string;
  slug: string;
  location: string;
  description?: string;
  category: string;
  image?: string;
  created_at?: string;
}

interface Testimonial {
  id: string;
  name: string;
  package: string;
  rating: number;
  comment: string;
  date: string;
  avatar?: string;
  created_at?: string;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
  total_bookings: number;
  created_at?: string;
}

export default function AdminPackages() {
  const navigate = useNavigate();
  const [packages, setPackages] = useState<Package[]>([]);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);

  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPackage, setEditingPackage] = useState<Package | null>(null);
  const [editingDestination, setEditingDestination] =
    useState<Destination | null>(null);
  const [editingTestimonial, setEditingTestimonial] =
    useState<Testimonial | null>(null);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(true);
  const [activeView, setActiveView] = useState("packages");
  const [formType, setFormType] = useState<
    "package" | "destination" | "testimonial" | "customer"
  >("package");

  // company info for settings
  const { info: companyInfo, save: saveCompanyInfo } = useCompanyInfo();
  const [settingsForm, setSettingsForm] = useState({
    whatsapp: companyInfo.whatsapp,
  });

  useEffect(() => {
    setSettingsForm({ whatsapp: companyInfo.whatsapp });
  }, [companyInfo]);

  useEffect(() => {
    const isAdmin = localStorage.getItem("isAdmin");
    if (!isAdmin) {
      setIsAuthenticated(false);
      navigate("/admin/login");
      return;
    }
    setIsAuthenticated(true);
    loadAllData();
  }, [navigate]);

  async function loadAllData() {
    try {
      const results = await Promise.allSettled([
        loadPackages(),
        loadDestinations(),
        loadTestimonials(),
        loadCustomers(),
      ]);

      // Log any errors but don't throw
      results.forEach((result, index) => {
        if (result.status === "rejected") {
          const names = [
            "packages",
            "destinations",
            "testimonials",
            "customers",
          ];
          console.error(`Error loading ${names[index]}:`, result.reason);
        }
      });
    } catch (error) {
      console.error("Error loading data:", error);
    } finally {
      setLoading(false);
    }
  }

  async function loadPackages() {
    try {
      const data = await getPackages();
      setPackages(data);
    } catch (error) {
      console.error("Error loading packages:", error);
    }
  }

  async function loadDestinations() {
    try {
      // Mock data - replace with actual API call later
      const mockDestinations: Destination[] = [
        {
          id: "1",
          name: "Masjid Demak",
          slug: "masjid-demak",
          location: "Demak, Jawa Tengah",
          description: "Masjid tertua di Jawa yang didirikan oleh Wali Songo",
          category: "Masjid Bersejarah",
          created_at: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Makam Sunan Ampel",
          slug: "makam-sunan-ampel",
          location: "Surabaya, Jawa Timur",
          description: "Makam salah satu anggota Wali Songo",
          category: "Makam Wali",
          created_at: new Date().toISOString(),
        },
      ];
      setDestinations(mockDestinations);
      return Promise.resolve();
    } catch (error) {
      console.error("Error loading destinations:", error);
      return Promise.resolve(); // Don't throw, just resolve
    }
  }

  async function loadTestimonials() {
    try {
      // Mock data - replace with actual API call later
      const mockTestimonials: Testimonial[] = [
        {
          id: "1",
          name: "Ahmad Fauzi",
          package: "Ziarah Wali Songo 3D2N",
          rating: 5,
          comment:
            "Pengalaman yang sangat berkesan, tour guide sangat knowledgeable",
          date: "2024-01-15",
          created_at: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Siti Nurhaliza",
          package: "Wisata Religi Cirebon",
          rating: 5,
          comment: "Alhamdulillah perjalanan sangat lancar dan bermakna",
          date: "2024-01-20",
          created_at: new Date().toISOString(),
        },
      ];
      setTestimonials(mockTestimonials);
      return Promise.resolve();
    } catch (error) {
      console.error("Error loading testimonials:", error);
      return Promise.resolve();
    }
  }

  async function loadCustomers() {
    try {
      // Mock data - replace with actual API call later
      const mockCustomers: Customer[] = [
        {
          id: "1",
          name: "Budi Santoso",
          email: "budi@example.com",
          phone: "081234567890",
          address: "Jakarta Selatan",
          total_bookings: 3,
          created_at: new Date().toISOString(),
        },
        {
          id: "2",
          name: "Dewi Lestari",
          email: "dewi@example.com",
          phone: "081234567891",
          address: "Bandung",
          total_bookings: 1,
          created_at: new Date().toISOString(),
        },
      ];
      setCustomers(mockCustomers);
      return Promise.resolve();
    } catch (error) {
      console.error("Error loading customers:", error);
      return Promise.resolve();
    }
  }

  // Package handlers
  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);

    const formData = new FormData(e.currentTarget);

    try {
      if (formType === "package") {
        await handlePackageSubmit(formData);
      } else if (formType === "destination") {
        await handleDestinationSubmit(formData);
      } else if (formType === "testimonial") {
        await handleTestimonialSubmit(formData);
      } else if (formType === "customer") {
        await handleCustomerSubmit(formData);
      }

      setShowForm(false);
      resetFormStates();

      // Reset form setelah delay kecil untuk menghindari error
      setTimeout(() => {
        const form = e.currentTarget;
        if (form) form.reset();
      }, 100);
    } catch (error: any) {
      console.error("Error saving data:", error);
      alert("Gagal menyimpan data: " + (error?.message || "Unknown error"));
    } finally {
      setSubmitting(false);
    }
  }

  async function handlePackageSubmit(formData: FormData) {
    const priceStr = (formData.get("price") as string) || "";
    const price = priceStr ? parseInt(priceStr.replace(/[^0-9]/g, ""), 10) : 0;

    const packageData: CreatePackageInput = {
      title: (formData.get("title") as string) || "",
      slug: (formData.get("slug") as string) || "",
      description: (formData.get("description") as string) || undefined,
      price,
      duration: (formData.get("duration") as string) || "",
      type: (formData.get("type") as PackageType) || ("open" as PackageType),
      facilities: ((formData.get("facilities") as string) || "")
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
    };

    if (editingPackage) {
      await updatePackage(editingPackage.id, packageData);
      alert("Paket berhasil diupdate!");
    } else {
      await createPackage(packageData);
      alert("Paket berhasil ditambahkan!");
    }
  }

  async function handleDestinationSubmit(formData: FormData) {
    const destinationData: Omit<Destination, "id" | "created_at"> = {
      name: (formData.get("name") as string) || "",
      slug: (formData.get("slug") as string) || "",
      location: (formData.get("location") as string) || "",
      description: (formData.get("description") as string) || undefined,
      category: (formData.get("category") as string) || "",
      image: (formData.get("image") as string) || undefined,
    };

    if (editingDestination) {
      // Update existing
      setDestinations((prev) =>
        prev.map((d) =>
          d.id === editingDestination.id
            ? { ...d, ...destinationData, created_at: d.created_at }
            : d,
        ),
      );
      alert("Destinasi berhasil diupdate!");
    } else {
      // Add new
      const newDestination: Destination = {
        ...destinationData,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
      };
      setDestinations((prev) => [...prev, newDestination]);
      alert("Destinasi berhasil ditambahkan!");
    }
  }

  async function handleTestimonialSubmit(formData: FormData) {
    const testimonialData: Omit<Testimonial, "id" | "created_at"> = {
      name: (formData.get("name") as string) || "",
      package: (formData.get("package") as string) || "",
      rating: parseInt((formData.get("rating") as string) || "5", 10),
      comment: (formData.get("comment") as string) || "",
      date:
        (formData.get("date") as string) ||
        new Date().toISOString().split("T")[0],
      avatar: (formData.get("avatar") as string) || undefined,
    };

    if (editingTestimonial) {
      setTestimonials((prev) =>
        prev.map((t) =>
          t.id === editingTestimonial.id
            ? { ...t, ...testimonialData, created_at: t.created_at }
            : t,
        ),
      );
      alert("Testimoni berhasil diupdate!");
    } else {
      const newTestimonial: Testimonial = {
        ...testimonialData,
        id: Date.now().toString(),
        created_at: new Date().toISOString(),
      };
      setTestimonials((prev) => [...prev, newTestimonial]);
      alert("Testimoni berhasil ditambahkan!");
    }
  }

  async function handleCustomerSubmit(formData: FormData) {
    const customerData: Omit<Customer, "id" | "created_at" | "total_bookings"> =
      {
        name: (formData.get("name") as string) || "",
        email: (formData.get("email") as string) || "",
        phone: (formData.get("phone") as string) || "",
        address: (formData.get("address") as string) || undefined,
      };

    if (editingCustomer) {
      setCustomers((prev) =>
        prev.map((c) =>
          c.id === editingCustomer.id
            ? { ...c, ...customerData, created_at: c.created_at }
            : c,
        ),
      );
      alert("Pelanggan berhasil diupdate!");
    } else {
      const newCustomer: Customer = {
        ...customerData,
        id: Date.now().toString(),
        total_bookings: 0,
        created_at: new Date().toISOString(),
      };
      setCustomers((prev) => [...prev, newCustomer]);
      alert("Pelanggan berhasil ditambahkan!");
    }
  }

  async function handleDelete(type: string, id: string, title: string) {
    if (!confirm(`Yakin ingin menghapus "${title}"?`)) return;

    try {
      if (type === "package") {
        await deletePackage(id);
        await loadPackages();
      } else if (type === "destination") {
        setDestinations((prev) => prev.filter((d) => d.id !== id));
      } else if (type === "testimonial") {
        setTestimonials((prev) => prev.filter((t) => t.id !== id));
      } else if (type === "customer") {
        setCustomers((prev) => prev.filter((c) => c.id !== id));
      }
      alert("Data berhasil dihapus!");
    } catch (error) {
      console.error("Error deleting:", error);
      alert("Gagal menghapus data");
    }
  }

  function handleEdit(type: string, item: any) {
    if (type === "package") {
      setEditingPackage(item);
      setFormType("package");
    } else if (type === "destination") {
      setEditingDestination(item);
      setFormType("destination");
    } else if (type === "testimonial") {
      setEditingTestimonial(item);
      setFormType("testimonial");
    } else if (type === "customer") {
      setEditingCustomer(item);
      setFormType("customer");
    }
    setShowForm(true);
  }

  function handleCloseForm() {
    setShowForm(false);
    // Delay reset untuk menghindari error
    setTimeout(() => {
      resetFormStates();
    }, 100);
  }

  function resetFormStates() {
    setEditingPackage(null);
    setEditingDestination(null);
    setEditingTestimonial(null);
    setEditingCustomer(null);
  }

  function handleLogout() {
    localStorage.removeItem("isAdmin");
    navigate("/admin/login");
  }

  function handleNavigation(view: string) {
    setActiveView(view);
  }

  function openAddForm(
    type: "package" | "destination" | "testimonial" | "customer",
  ) {
    setFormType(type);
    resetFormStates();
    setShowForm(true);
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Welcome to Dashboard
        </h2>
        <p className="text-gray-600">
          Selamat datang di Admin Panel Wisata Religi Indonesia
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
          <button
            onClick={() => handleNavigation("packages")}
            className="p-6 bg-gradient-to-br from-[#e8f5f0] to-white rounded-xl border border-gray-200 hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-[#1e7e5e] text-white rounded-lg flex items-center justify-center mb-3">
              <Plus className="w-6 h-6" />
            </div>
            <div className="font-bold text-gray-900 mb-1">
              Tambah Paket Baru
            </div>
            <div className="text-sm text-gray-600">
              Buat paket wisata religi
            </div>
          </button>

          <button
            onClick={() => handleNavigation("destinations")}
            className="p-6 bg-gradient-to-br from-[#e8f5f0] to-white rounded-xl border border-gray-200 hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-[#1e7e5e] text-white rounded-lg flex items-center justify-center mb-3">
              <MapPin className="w-6 h-6" />
            </div>
            <div className="font-bold text-gray-900 mb-1">Kelola Destinasi</div>
            <div className="text-sm text-gray-600">Update tempat wisata</div>
          </button>

          <button
            onClick={() => handleNavigation("testimonials")}
            className="p-6 bg-gradient-to-br from-[#e8f5f0] to-white rounded-xl border border-gray-200 hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-[#1e7e5e] text-white rounded-lg flex items-center justify-center mb-3">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="font-bold text-gray-900 mb-1">
              Moderasi Testimoni
            </div>
            <div className="text-sm text-gray-600">Review feedback jamaah</div>
          </button>

          <button
            onClick={() => handleNavigation("customers")}
            className="p-6 bg-gradient-to-br from-[#e8f5f0] to-white rounded-xl border border-gray-200 hover:shadow-md transition-all text-left"
          >
            <div className="w-12 h-12 bg-[#1e7e5e] text-white rounded-lg flex items-center justify-center mb-3">
              <Users className="w-6 h-6" />
            </div>
            <div className="font-bold text-gray-900 mb-1">Kelola Pelanggan</div>
            <div className="text-sm text-gray-600">Manajemen data jamaah</div>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
        <h3 className="text-lg font-bold text-gray-900 mb-4">
          Aktivitas Terbaru
        </h3>
        <div className="h-64 bg-gradient-to-br from-[#e8f5f0] to-amber-50 rounded-xl flex items-center justify-center text-gray-500 font-semibold">
          📊 Grafik Statistik Booking & Revenue
        </div>
      </div>
    </div>
  );

  const renderDestinations = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Kelola Destinasi</h2>
        <Button
          onClick={() => openAddForm("destination")}
          className="bg-gradient-to-r from-[#1e7e5e] to-[#165a44] hover:shadow-lg transition-all gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Destinasi
        </Button>
      </div>

      {destinations.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <MapPin className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg mb-2 font-medium">Belum ada destinasi</p>
          <p className="text-sm">
            Klik tombol "Tambah Destinasi" untuk membuat destinasi baru
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Destinasi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Lokasi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Kategori
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {destinations.map((dest) => (
                <tr
                  key={dest.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#1e7e5e] to-[#165a44]"></div>
                      <div className="font-semibold text-gray-900">
                        {dest.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{dest.location}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-600">
                      {dest.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit("destination", dest)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#1e7e5e] hover:text-white transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete("destination", dest.id, dest.name)
                        }
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all"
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
      )}
    </div>
  );

  const renderTestimonials = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Kelola Testimoni</h2>
        <Button
          onClick={() => openAddForm("testimonial")}
          className="bg-gradient-to-r from-[#1e7e5e] to-[#165a44] hover:shadow-lg transition-all gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Testimoni
        </Button>
      </div>

      {testimonials.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg mb-2 font-medium">Belum ada testimoni</p>
          <p className="text-sm">
            Klik tombol "Tambah Testimoni" untuk membuat testimoni baru
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Nama
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Paket
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Rating
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Tanggal
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {testimonials.map((testi) => (
                <tr
                  key={testi.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1e7e5e] to-[#f59e0b] flex items-center justify-center text-white font-bold">
                        {testi.name[0]}
                      </div>
                      <div className="font-semibold text-gray-900">
                        {testi.name}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{testi.package}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: testi.rating }).map((_, i) => (
                        <span key={i} className="text-yellow-400">
                          ⭐
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {new Date(testi.date).toLocaleDateString("id-ID")}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit("testimonial", testi)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#1e7e5e] hover:text-white transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete("testimonial", testi.id, testi.name)
                        }
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all"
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
      )}
    </div>
  );

  const renderCustomers = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Kelola Pelanggan</h2>
        <Button
          onClick={() => openAddForm("customer")}
          className="bg-gradient-to-r from-[#1e7e5e] to-[#165a44] hover:shadow-lg transition-all gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Pelanggan
        </Button>
      </div>

      {customers.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <Users className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg mb-2 font-medium">Belum ada pelanggan</p>
          <p className="text-sm">
            Klik tombol "Tambah Pelanggan" untuk membuat data pelanggan baru
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Nama
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Telepon
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase">
                  Total Booking
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {customers.map((cust) => (
                <tr
                  key={cust.id}
                  className="border-t border-gray-100 hover:bg-gray-50"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#1e7e5e] to-[#165a44] flex items-center justify-center text-white font-bold">
                        {cust.name[0]}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {cust.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {cust.address || "-"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{cust.email}</td>
                  <td className="px-6 py-4 text-gray-700">{cust.phone}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600">
                      {cust.total_bookings} booking
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit("customer", cust)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#1e7e5e] hover:text-white transition-all"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete("customer", cust.id, cust.name)
                        }
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-red-600 hover:text-white transition-all"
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
      )}
    </div>
  );

  const handleSettingsSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    saveCompanyInfo({ whatsapp: settingsForm.whatsapp });
    alert("Informasi perusahaan berhasil diperbarui");
  };

  const renderSettings = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
      <h2 className="text-xl font-bold text-gray-900 mb-6">Pengaturan</h2>
      <form onSubmit={handleSettingsSubmit} className="space-y-6">
        <div>
          <label className="block font-semibold mb-2 text-gray-900 text-sm">
            Nomor WhatsApp (HP) untuk Footer
          </label>
          <input
            type="tel"
            value={settingsForm.whatsapp}
            onChange={(e) =>
              setSettingsForm((prev) => ({ ...prev, whatsapp: e.target.value }))
            }
            className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
            placeholder="6281234567890"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            Masukkan nomor tanpa tanda + atau spasi, format internasional.
          </p>
        </div>
        <div className="flex gap-3 pt-4">
          <Button
            type="submit"
            className="flex-1 py-6 bg-gradient-to-r from-[#1e7e5e] to-[#165a44]"
          >
            Simpan Pengaturan
          </Button>
        </div>
      </form>
    </div>
  );

  const renderPackages = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-7">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900">Daftar Paket Wisata</h2>
        <Button
          onClick={() => openAddForm("package")}
          className="bg-gradient-to-r from-[#1e7e5e] to-[#165a44] hover:shadow-lg transition-all gap-2"
        >
          <Plus className="w-4 h-4" />
          Tambah Paket
        </Button>
      </div>

      {packages.length === 0 ? (
        <div className="text-center py-16 text-gray-500">
          <PackageIcon className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-lg mb-2 font-medium">Belum ada paket wisata</p>
          <p className="text-sm">
            Klik tombol "Tambah Paket" untuk membuat paket baru
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Paket
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Destinasi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Durasi
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Harga
                </th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-600 uppercase tracking-wider">
                  Aksi
                </th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr
                  key={pkg.id}
                  className="border-t border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-[#1e7e5e] to-[#165a44] flex-shrink-0"></div>
                      <div>
                        <div className="font-semibold text-gray-900">
                          {pkg.title}
                        </div>
                        <div className="text-xs text-gray-500">
                          {pkg.type === "open" ? "Open Trip" : "Private Trip"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {pkg.slug.split("-").slice(0, 2).join(" ") || "Indonesia"}
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    {pkg.duration || "-"}
                  </td>
                  <td className="px-6 py-4 text-[#1e7e5e] font-bold">
                    Rp {pkg.price ? pkg.price.toLocaleString("id-ID") : "-"}
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-green-50 text-green-600">
                      Aktif
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleEdit("package", pkg)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-[#1e7e5e] hover:text-white hover:border-[#1e7e5e] transition-all"
                        title="Edit"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() =>
                          handleDelete("package", pkg.id, pkg.title)
                        }
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"
                        title="Hapus"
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
      )}
    </div>
  );

  const renderContent = () => {
    switch (activeView) {
      case "dashboard":
        return renderDashboard();
      case "packages":
        return renderPackages();
      case "destinations":
        return renderDestinations();
      case "testimonials":
        return renderTestimonials();
      case "customers":
        return renderCustomers();
      case "settings":
        return renderSettings();
      default:
        return renderPackages();
    }
  };

  const getPageTitle = () => {
    switch (activeView) {
      case "dashboard":
        return "Dashboard";
      case "packages":
        return "Kelola Paket Wisata";
      case "destinations":
        return "Kelola Destinasi";
      case "testimonials":
        return "Kelola Testimoni";
      case "customers":
        return "Kelola Pelanggan";
      case "settings":
        return "Pengaturan";
      default:
        return "Dashboard";
    }
  };

  const renderForm = () => {
    if (formType === "package") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Judul Paket <span className="text-red-500">*</span>
            </label>
            <input
              name="title"
              defaultValue={editingPackage?.title}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
              placeholder="Contoh: Ziarah Wali Songo Jawa Tengah"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Slug (URL) <span className="text-red-500">*</span>
            </label>
            <input
              name="slug"
              defaultValue={editingPackage?.slug}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent font-mono text-sm"
              placeholder="ziarah-wali-songo-jawa-tengah"
              pattern="[a-z0-9\\-]+"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Deskripsi
            </label>
            <textarea
              name="description"
              defaultValue={editingPackage?.description || ""}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
              rows={4}
              placeholder="Deskripsi lengkap paket wisata..."
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold mb-2 text-gray-900 text-sm">
                Harga <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                name="price"
                defaultValue={editingPackage?.price}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
                placeholder="850000"
                min="0"
                required
              />
            </div>

            <div>
              <label className="block font-semibold mb-2 text-gray-900 text-sm">
                Durasi <span className="text-red-500">*</span>
              </label>
              <input
                name="duration"
                defaultValue={editingPackage?.duration}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
                placeholder="3 Hari 2 Malam"
                required
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Tipe Paket <span className="text-red-500">*</span>
            </label>
            <select
              name="type"
              defaultValue={editingPackage?.type || "open"}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
              required
            >
              <option value="open">Open Trip</option>
              <option value="private">Private Trip</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Fasilitas
            </label>
            <input
              name="facilities"
              defaultValue={(editingPackage?.facilities || []).join(", ")}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent"
              placeholder="Bus AC, Hotel Bintang 3, Makan 3x, Guide Profesional"
            />
            <p className="text-xs text-gray-500 mt-1">
              Pisahkan dengan koma (,)
            </p>
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 py-6 bg-gradient-to-r from-[#1e7e5e] to-[#165a44] hover:shadow-lg"
              disabled={submitting}
            >
              {submitting
                ? "Menyimpan..."
                : editingPackage
                  ? "Update Paket"
                  : "Tambah Paket"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseForm}
              className="flex-1 py-6"
              disabled={submitting}
            >
              Batal
            </Button>
          </div>
        </form>
      );
    }

    if (formType === "destination") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Nama Destinasi <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              defaultValue={editingDestination?.name}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="Masjid Demak"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Slug (URL) <span className="text-red-500">*</span>
            </label>
            <input
              name="slug"
              defaultValue={editingDestination?.slug}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] font-mono text-sm"
              placeholder="masjid-demak"
              pattern="[a-z0-9\\-]+"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Lokasi <span className="text-red-500">*</span>
            </label>
            <input
              name="location"
              defaultValue={editingDestination?.location}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="Demak, Jawa Tengah"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Kategori <span className="text-red-500">*</span>
            </label>
            <select
              name="category"
              defaultValue={editingDestination?.category}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              required
            >
              <option value="">Pilih Kategori</option>
              <option value="Masjid Bersejarah">Masjid Bersejarah</option>
              <option value="Makam Wali">Makam Wali</option>
              <option value="Pesantren">Pesantren</option>
              <option value="Museum Islam">Museum Islam</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Deskripsi
            </label>
            <textarea
              name="description"
              defaultValue={editingDestination?.description}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              rows={4}
              placeholder="Deskripsi destinasi..."
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              URL Gambar
            </label>
            <input
              name="image"
              defaultValue={editingDestination?.image}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 py-6 bg-gradient-to-r from-[#1e7e5e] to-[#165a44]"
              disabled={submitting}
            >
              {submitting
                ? "Menyimpan..."
                : editingDestination
                  ? "Update Destinasi"
                  : "Tambah Destinasi"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseForm}
              className="flex-1 py-6"
              disabled={submitting}
            >
              Batal
            </Button>
          </div>
        </form>
      );
    }

    if (formType === "testimonial") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Nama Jamaah <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              defaultValue={editingTestimonial?.name}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="Ahmad Fauzi"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Nama Paket <span className="text-red-500">*</span>
            </label>
            <input
              name="package"
              defaultValue={editingTestimonial?.package}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="Ziarah Wali Songo 3D2N"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Rating <span className="text-red-500">*</span>
            </label>
            <select
              name="rating"
              defaultValue={editingTestimonial?.rating || 5}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              required
            >
              <option value="5">⭐⭐⭐⭐⭐ (5 bintang)</option>
              <option value="4">⭐⭐⭐⭐ (4 bintang)</option>
              <option value="3">⭐⭐⭐ (3 bintang)</option>
              <option value="2">⭐⭐ (2 bintang)</option>
              <option value="1">⭐ (1 bintang)</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Testimoni <span className="text-red-500">*</span>
            </label>
            <textarea
              name="comment"
              defaultValue={editingTestimonial?.comment}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              rows={4}
              placeholder="Alhamdulillah perjalanan sangat lancar..."
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Tanggal <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              name="date"
              defaultValue={editingTestimonial?.date}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              required
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 py-6 bg-gradient-to-r from-[#1e7e5e] to-[#165a44]"
              disabled={submitting}
            >
              {submitting
                ? "Menyimpan..."
                : editingTestimonial
                  ? "Update Testimoni"
                  : "Tambah Testimoni"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseForm}
              className="flex-1 py-6"
              disabled={submitting}
            >
              Batal
            </Button>
          </div>
        </form>
      );
    }

    if (formType === "customer") {
      return (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <input
              name="name"
              defaultValue={editingCustomer?.name}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="Budi Santoso"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              defaultValue={editingCustomer?.email}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="budi@example.com"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Nomor Telepon <span className="text-red-500">*</span>
            </label>
            <input
              type="tel"
              name="phone"
              defaultValue={editingCustomer?.phone}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              placeholder="081234567890"
              required
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-gray-900 text-sm">
              Alamat
            </label>
            <textarea
              name="address"
              defaultValue={editingCustomer?.address}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e7e5e]"
              rows={3}
              placeholder="Alamat lengkap pelanggan..."
            />
          </div>

          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              className="flex-1 py-6 bg-gradient-to-r from-[#1e7e5e] to-[#165a44]"
              disabled={submitting}
            >
              {submitting
                ? "Menyimpan..."
                : editingCustomer
                  ? "Update Pelanggan"
                  : "Tambah Pelanggan"}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={handleCloseForm}
              className="flex-1 py-6"
              disabled={submitting}
            >
              Batal
            </Button>
          </div>
        </form>
      );
    }
  };

  const getFormTitle = () => {
    const action =
      editingPackage ||
      editingDestination ||
      editingTestimonial ||
      editingCustomer
        ? "Edit"
        : "Tambah";
    switch (formType) {
      case "package":
        return `${action} Paket`;
      case "destination":
        return `${action} Destinasi`;
      case "testimonial":
        return `${action} Testimoni`;
      case "customer":
        return `${action} Pelanggan`;
      default:
        return `${action} Data`;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8faf9] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#1e7e5e] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-[#f8faf9] flex">
      {/* Sidebar */}
      <aside className="w-72 bg-white border-r border-gray-200 fixed h-screen overflow-y-auto">
        <div className="p-6 border-b border-gray-200 bg-gradient-to-br from-[#1e7e5e] to-[#165a44]">
          <div className="flex items-center gap-3 text-white">
            <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center font-bold text-xl">
              W
            </div>
            <div>
              <h2 className="font-bold text-lg">Wisata Religi</h2>
              <p className="text-xs opacity-90 uppercase tracking-wide">
                Admin Panel
              </p>
            </div>
          </div>
        </div>

        <nav className="p-4">
          <div className="mb-6">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Menu Utama
            </p>
            <button
              onClick={() => handleNavigation("dashboard")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === "dashboard"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <Home className="w-5 h-5" />
              Dashboard
            </button>
          </div>

          <div className="mb-6">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Konten
            </p>
            <button
              onClick={() => handleNavigation("packages")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-1 ${
                activeView === "packages"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <PackageIcon className="w-5 h-5" />
              Paket Wisata
              <span
                className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeView === "packages"
                    ? "bg-white/20 text-white"
                    : "bg-[#f59e0b] text-white"
                }`}
              >
                {packages.length}
              </span>
            </button>
            <button
              onClick={() => handleNavigation("destinations")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all mb-1 ${
                activeView === "destinations"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <MapPin className="w-5 h-5" />
              Destinasi
              <span
                className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeView === "destinations"
                    ? "bg-white/20 text-white"
                    : "bg-blue-500 text-white"
                }`}
              >
                {destinations.length}
              </span>
            </button>
            <button
              onClick={() => handleNavigation("testimonials")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === "testimonials"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <MessageSquare className="w-5 h-5" />
              Testimoni
              <span
                className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeView === "testimonials"
                    ? "bg-white/20 text-white"
                    : "bg-green-500 text-white"
                }`}
              >
                {testimonials.length}
              </span>
            </button>
          </div>

          <div className="mb-6">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Manajemen
            </p>
            <button
              onClick={() => handleNavigation("customers")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === "customers"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <Users className="w-5 h-5" />
              Pelanggan
              <span
                className={`ml-auto text-xs font-bold px-2 py-0.5 rounded-full ${
                  activeView === "customers"
                    ? "bg-white/20 text-white"
                    : "bg-purple-500 text-white"
                }`}
              >
                {customers.length}
              </span>
            </button>
          </div>

          <div>
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider px-3 mb-2">
              Pengaturan
            </p>
            <button
              onClick={() => handleNavigation("settings")}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeView === "settings"
                  ? "bg-gradient-to-r from-[#1e7e5e] to-[#165a44] text-white shadow-lg"
                  : "text-gray-700 hover:bg-[#e8f5f0] hover:text-[#1e7e5e]"
              }`}
            >
              <Settings className="w-5 h-5" />
              Pengaturan
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="ml-72 flex-1 p-6">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-4 mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">
              {getPageTitle()}
            </h1>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>Home</span>
              <span>›</span>
              <span>{getPageTitle()}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari..."
                className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#1e7e5e] focus:border-transparent w-64"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#1e7e5e] to-[#f59e0b] flex items-center justify-center text-white font-bold">
                A
              </div>
              <div className="text-sm">
                <div className="font-semibold text-gray-900">Admin</div>
                <div className="text-gray-500 text-xs">Super Admin</div>
              </div>
            </div>
            <Button variant="outline" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              Logout
            </Button>
          </div>
        </div>

        {activeView === "packages" && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-5 mb-6">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    {packages.length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium mt-1">
                    Total Paket
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-[#e8f5f0] text-[#1e7e5e] flex items-center justify-center">
                  <PackageIcon className="w-6 h-6" />
                </div>
              </div>
              <div className="text-xs font-semibold text-green-600">
                ↑ Aktif
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    {packages.filter((p) => p.type === "open").length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium mt-1">
                    Open Trip
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
                  <Users className="w-6 h-6" />
                </div>
              </div>
              <div className="text-xs font-semibold text-green-600">
                ↑ Available
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    {packages.filter((p) => p.type === "private").length}
                  </div>
                  <div className="text-sm text-gray-600 font-medium mt-1">
                    Private Trip
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center text-xl">
                  🔒
                </div>
              </div>
              <div className="text-xs font-semibold text-amber-600">Custom</div>
            </div>

            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="text-3xl font-bold text-gray-900">
                    {destinations.length}+
                  </div>
                  <div className="text-sm text-gray-600 font-medium mt-1">
                    Destinasi
                  </div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <MapPin className="w-6 h-6" />
                </div>
              </div>
              <div className="text-xs font-semibold text-gray-600">
                Seluruh Indonesia
              </div>
            </div>
          </div>
        )}

        {renderContent()}
      </main>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {getFormTitle()}
              </h2>
              <button
                onClick={handleCloseForm}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {renderForm()}
          </div>
        </div>
      )}
    </div>
  );
}
