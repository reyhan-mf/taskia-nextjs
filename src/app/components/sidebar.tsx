"use client";
import Image from "next/image";
import { usePathname } from 'next/navigation'
export default function Sidebar() {
    const pathname = usePathname();
    return (
              <div
                id="Sidebar"
                className="w-[280px] flex flex-col gap-[30px] p-[30px] shrink-0 h-screen overflow-y-scroll no-scrollbar"
              >
                <div className="flex justify-center">
                  <Image src="/img/logo.svg" alt="logo" width={120} height={40} />
                </div>
                <div className="general-menu flex flex-col gap-[18px]">
                  <h3 className="font-semibold text-sm leading-[21px]">GENERAL</h3>
                  <a
                    href="/home/dashboard"
                    className={
                      pathname === "/home/dashboard"
                        ? "flex items-center gap-[10px] p-[12px_16px] h-12 rounded-full bg-taskia-light-orange drop-shadow-[0_10px_20px_rgba(255,216,141,0.50)]"
                        : "flex items-center gap-[10px] p-[12px_16px] h-12 rounded-full border border-taskia-background-grey"
                    }
                  >
                    <div className="w-6 h-6">
                      <Image
                        src="/img/icons/note-favorite.svg"
                        alt="icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    <p className="font-semibold">Manage Task</p>
                  </a>
                </div>
                <hr className="text-taskia-background-grey" />
                <div className="general-menu flex flex-col gap-[18px]">
                  <h3 className="font-semibold text-sm leading-[21px]">OTHERS</h3>
                  <a
                    href="/home/settings"
                    className={
                      pathname === "/home/settings"
                        ? "flex items-center gap-[10px] p-[12px_16px] h-12 rounded-full bg-taskia-light-orange drop-shadow-[0_10px_20px_rgba(255,216,141,0.50)]"
                        : "flex items-center gap-[10px] p-[12px_16px] h-12 rounded-full border border-taskia-background-grey"
                    }
                  >
                    <div className="w-6 h-6">
                      <Image
                        src="/img/icons/setting-2.svg"
                        alt="icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    <p className="font-semibold">Settings</p>
                  </a>
                  <a
                    href="signin.html"
                    className="flex items-center gap-[10px] p-[12px_16px] h-12 rounded-full border border-taskia-background-grey"
                  >
                    <div className="w-6 h-6">
                      <Image
                        src="/img/icons/forbidden-2.svg"
                        alt="icon"
                        width={24}
                        height={24}
                      />
                    </div>
                    <p className="font-semibold">Logout</p>
                  </a>
                </div>
              </div>
    )
}