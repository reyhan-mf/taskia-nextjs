import Image from "next/image";

export default function Searchbar() {
  return (
        <div className="dashboard-search flex items-center p-[12px_20px] rounded-full border border-taskia-background-grey w-[400px] h-12 focus-within:ring-2 focus-within:ring-taskia-purple">
          <input
            type="text"
            className="font-semibold placeholder:text-taskia-grey placeholder:font-normal focus:outline-none w-full"
            placeholder="Search by report name..."
            name="name"
            required
          />
          <button className="ml-[10px] w-6 h-6 flex items-center justify-center">
            <Image
              src="/img/icons/search-normal.svg"
              alt="icon"
              width={24}
              height={24}
            />
          </button>
        </div>
  );
}
