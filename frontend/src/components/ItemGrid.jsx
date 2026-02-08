export default function ItemGrid({ items = [], onAdd }) {

  // ✅ EXTENDED, STABLE IMAGE CATALOG (Pixabay CDN)
  const imageCatalog = {
    laptop: [
      "https://cdn.pixabay.com/photo/2015/05/31/10/55/laptop-791886_640.jpg",
      "https://cdn.pixabay.com/photo/2014/09/24/14/29/macbook-459196_640.jpg",
      "https://cdn.pixabay.com/photo/2016/11/29/09/08/laptop-1868612_640.jpg",
    ],

    headphones: [
      "https://cdn.pixabay.com/photo/2016/11/29/09/08/headphones-1868612_640.jpg",
      "https://cdn.pixabay.com/photo/2017/01/15/14/48/headphones-1983395_640.jpg",
      "https://cdn.pixabay.com/photo/2016/11/22/19/15/headphones-1850512_640.jpg",
    ],

    smartphone: [
      "https://cdn.pixabay.com/photo/2017/12/27/14/44/mobile-phone-3040802_640.jpg",
      "https://cdn.pixabay.com/photo/2016/11/29/05/08/apple-1867461_640.jpg",
      "https://cdn.pixabay.com/photo/2015/02/02/11/09/office-620822_640.jpg",
    ],

    tablet: [
      "https://cdn.pixabay.com/photo/2016/11/29/09/32/ipad-1869609_640.jpg",
      "https://cdn.pixabay.com/photo/2016/03/27/21/16/tablet-1284110_640.jpg",
    ],

    watch: [
      "https://cdn.pixabay.com/photo/2017/01/06/19/15/apple-watch-1958328_640.jpg",
      "https://cdn.pixabay.com/photo/2016/11/29/03/53/apple-watch-1867463_640.jpg",
    ],

    camera: [
      "https://cdn.pixabay.com/photo/2016/11/29/12/54/camera-1869414_640.jpg",
      "https://cdn.pixabay.com/photo/2015/07/02/10/22/camera-828597_640.jpg",
    ],

    accessories: [
      "https://cdn.pixabay.com/photo/2017/01/06/19/15/usb-1958328_640.jpg",
      "https://cdn.pixabay.com/photo/2016/03/27/21/16/charger-1284110_640.jpg",
      "https://cdn.pixabay.com/photo/2016/11/21/16/27/cable-1846178_640.jpg",
    ],

    default: [
      "https://cdn.pixabay.com/photo/2015/01/21/14/14/apple-606761_640.jpg",
    ],
  };

  // ✅ SAFE IMAGE PICKER WITH ROTATION
  const getImage = (name, index) => {
    if (typeof name !== "string") return imageCatalog.default[0];

    const key = name.toLowerCase();
    let images = imageCatalog.default;

    if (key.includes("laptop")) images = imageCatalog.laptop;
    else if (key.includes("headphone") || key.includes("earphone")) images = imageCatalog.headphones;
    else if (key.includes("phone") || key.includes("mobile")) images = imageCatalog.smartphone;
    else if (key.includes("tablet") || key.includes("ipad")) images = imageCatalog.tablet;
    else if (key.includes("watch")) images = imageCatalog.watch;
    else if (key.includes("camera")) images = imageCatalog.camera;
    else if (key.includes("charger") || key.includes("usb") || key.includes("cable")) images = imageCatalog.accessories;

    return images[index % images.length];
  };

  if (!Array.isArray(items) || items.length === 0) {
    return <p style={{ padding: 40 }}>Loading products…</p>;
  }

  return (
    <div className="grid">
      {items.map((item, index) => (
        <div key={item._id || index} className="card">

          <img
            src={getImage(item?.name, index)}
            alt={item?.name || "product"}
            className="product-img"
            loading="lazy"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = imageCatalog.default[0];
            }}
          />

          <h3>{item?.name || "Unnamed Product"}</h3>

          <p className="price">₹ {item?.price ?? "--"}</p>

          <button onClick={() => onAdd(item?._id)}>
            Add to Cart
          </button>

        </div>
      ))}
    </div>
  );
}
