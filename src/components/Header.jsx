import { useSelector } from 'react-redux';
import { selectCount, selectSubtotal } from '../cartSlice.js';
import { VND } from '../utils.js';

export default function Header() {
  const count = useSelector(selectCount);
  const subtotal = useSelector(selectSubtotal);
  return (
    <div className="header">
      <div className="header-title">
        <span>🛒</span> <span>Redux Cart</span>
      </div>
      <div className="chips">
        <div className="chip">Số món: {count}</div>
        <div className="chip">Tạm tính: {VND(subtotal)}</div>
      </div>
    </div>
  );
}
