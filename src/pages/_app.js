import BootstrapClient from "@/component/layout/BoostrapLayout";
import DefaultLayout from "@/component/layout/default";
import store from "@/component/store/slice/global";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import "@/styles/globals.css";
import "@/styles/first.scss";

import { Provider } from "react-redux";

const layouts = {
  DefaultLayout: DefaultLayout,
};

export default function App({ Component, pageProps }) {
  const Layout = layouts[Component.sp] || (({ children }) => <>{children}</>);
  return (
    <Provider store={store}>
      <Layout>
        <BootstrapClient />
        <ToastContainer position="top-right" />
        <Component {...pageProps} />
      </Layout>
    </Provider>
  );
}
