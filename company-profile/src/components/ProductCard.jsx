import React from 'react'; // ngimpor React ke file ini

const ProductCard = ({ product, onAdd }) => { // bikin komponen kartu produk yang nerima data product sama fungsi onAdd lewat props
  const formatPrice = (price) => { // fungsi buat ngubah angka harga jadi format duit Rupiah
    return new Intl.NumberFormat('id-ID', { // pake bawaan JavaScript buat format angka gaya Indonesia
      style: 'currency', // jenis formatnya mata uang
      currency: 'IDR', // mata uangnya Rupiah (IDR)
      minimumFractionDigits: 0 // biar gak ada angka koma ,00 di belakang harga
    }).format(price); // ngeformat angka price yang dimasukin ke fungsi
  }; // penutup fungsi formatPrice

  return ( // bagian buat nampilin kartu produk ke layar
    <div className="product-card" onClick={() => onAdd(product)}> {/* kotak kartu produk, pas diklik manggil fungsi onAdd sambil ngirim data produknya */}
      <div className="product-image-container"> {/* wadah pembungkus gambar produk */}
        <img src={product.image} alt={product.name} className="product-image" loading="lazy" /> {/* gambar produk, baru dimuat pas mau keliatan di layar */}
        <div className="product-category-badge">{product.category}</div> {/* label kecil buat nunjukin kategori produknya */}
      </div> {/* penutup wadah gambar */}
      <div className="product-info"> {/* wadah info teks nama sama harga produk */}
        <h3 className="product-name">{product.name}</h3> {/* nampilin nama produk */}
        <p className="product-price">{formatPrice(product.price)}</p> {/* nampilin harga produk yang udah diformat ke Rupiah */}
      </div> {/* penutup wadah info produk */}
    </div> // penutup kotak kartu produk
  ); // penutup return
}; // penutup komponen ProductCard

export default ProductCard; // ngirim komponen ProductCard keluar biar bisa dipake di file lain
