import { useEffect, useState } from "react";

/**
 * ✅ هذا يمنع prerender (SSG) أثناء build
 * ويجعل الصفحة تُحمّل عند الطلب فقط
 */
export async function getServerSideProps() {
  return { props: {} };
}

export default function Home() {
  const [data, setData] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/api/announcements");
        const json = await res.json();
        setData(json);
      } catch (e) {
        console.error("Failed to load data", e);
      }
    }
    load();
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-brandGreen mb-4">
        الصفحة الرئيسية
      </h1>

      {data.length === 0 ? (
        <p>لا توجد بيانات حالياً</p>
      ) : (
        <ul>
          {data.map(item => (
            <li key={item.id}>{item.title}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

/**
 * ✅ تعطيل Layout للصفحة الرئيسية إن أردت
 */
Home.getLayout = function PageLayout(page) {
  return <>{page}</>;
};