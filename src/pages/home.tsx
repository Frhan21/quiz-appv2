import { useUser } from "@clerk/clerk-react";
import Header from "../components/header";
import CategoryList from "../components/list-category";

const Home = () => {
  
  const { user } = useUser();
  return (
    <div className="h-screen w-full flex mx-auto flex-col rounded-b-2xl font-['Poppins, sans-serif']">
      <Header username={user?.fullName ?? "Guest"} />
      <div className="p-4 md:p-8 text-center">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Selamat Datang di Aplikasi Kuis!</h2>
        <p className="text-slate-600 text-lg">Pilih kategori di bawah untuk memulai kuis.</p>
      </div>
      <CategoryList/>
    </div>
  );
};

export default Home;
