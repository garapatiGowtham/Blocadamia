import { AlertTriangle } from "lucide-react";

export function TopBanner() {
  return (
    <div className="bg-gradient-to-r from-[#5c6bc0] to-[#3949ab] text-white border-b border-white/10 shadow-sm py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-5 w-5 flex-shrink-0" />
          <span className="font-medium text-sm sm:text-base text-white/90">
            Check out the{" "}
            <a
              className="underline text-white hover:text-white"
              target="_blank"
              rel="noopener noreferrer"
              href="https://learn.aptoslabs.com/en/dapp-templates/boilerplate-template"
            >
              template docs
            </a>
            {" "}to get started.
          </span>
        </div>
        <div className="ml-4 flex-shrink-0"></div>
      </div>
    </div>
  );
}
