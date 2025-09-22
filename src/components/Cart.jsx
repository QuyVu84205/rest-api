import { useDispatch, useSelector } from 'react-redux';
import { actions, selectItems, selectSubtotal } from '../cartSlice.js';
import { VND } from '../utils.js';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectItems);
  const subtotal = useSelector(selectSubtotal);

  return (
    <section className="card cart-wrap cart-fixed">
      <div className="cart-top">
        <h2 style={{ margin: 0 }}>Giỏ hàng</h2>
        <button className="btn btn-ghost" onClick={() => dispatch(actions.clear())}>Xóa hết</button>
      </div>

      {items.length === 0 ? (
        <div style={{ opacity: .75 }}>Chưa có sản phẩm nào.</div>
      ) : (
        <>
          {/* PHẦN DANH SÁCH CÓ SCROLL, KHÔNG LÀM TĂNG KÍCH CỠ THẺ */}
          <div className="cart-list">
            {items.map(it => (
              <div key={it.id} className="cart-item">
                <div style={{ fontWeight: 600 }}>{it.name}</div>

                <div className="qty">
                  <button className="btn" onClick={() => dispatch(actions.dec(it.id))}>−</button>
                  <span style={{ minWidth: 26, textAlign: 'center' }}>{it.qty}</span>
                  <button className="btn" onClick={() => dispatch(actions.inc(it.id))}>+</button>
                </div>

                <div className="price-cell">{VND(it.qty * it.price)}</div>

                <button className="btn btn-ghost" onClick={() => dispatch(actions.remove(it.id))}>
                  Xóa
                </button>
              </div>
            ))}
          </div>

          <div className="total">Tạm tính: {VND(subtotal)}</div>
        </>
      )}
    </section>
  );
}
