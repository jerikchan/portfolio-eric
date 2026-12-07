export default function Icon({ fontSize }: { fontSize: number | string }) {
  return (
    <div
      style={{
        fontSize,
        background: "#1c1917",
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fbbf24",
        fontWeight: "bold",
      }}
    >
      ZC
    </div>
  );
}

