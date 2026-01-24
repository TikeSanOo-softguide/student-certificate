import Router from "./route/router";
import { Toaster } from "@/components/ui/toaster";

const App = () => {
  return (
    <>
      <Router />
      <Toaster position="top-center" richColors />
    </>
  );
};

export default App;


