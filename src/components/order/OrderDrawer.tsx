import { useState } from 'react';
import { Drawer } from '../ui/Drawer';
import { CartLine } from './CartLine';
import { Icon } from '../ui/Icon';
import { ItemImage } from '../ui/ItemImage';
import { useCart } from '../../context/CartContext';
import { site } from '../../data/site';
import { formatPrice, toPersianDigits } from '../../lib/format';
import type { OrderType } from '../../types';

const orderTypes: { id: OrderType; label: string; emoji: string }[] = [
  { id: 'dine-in', label: 'در محل', emoji: '🪑' },
  { id: 'takeaway', label: 'بیرون‌بر', emoji: '🥡' },
];

export function OrderDrawer() {
  const {
    isOpen,
    close,
    lines,
    products,
    count,
    subtotal,
    deliveryFee,
    total,
    orderType,
    setOrderType,
    add,
  } = useCart();

  const [note, setNote] = useState('');

  const quickItems = products.slice(0, 4);

  return (
    <Drawer open={isOpen} onClose={close} labelledBy="order-drawer-title">
      <div className="drawer__head">
        <h2 className="drawer__title" id="order-drawer-title">
          <Icon name="bag" size={19} />
          ثبت سفارش
          {count > 0 && <span className="drawer__count">{toPersianDigits(count)}</span>}
        </h2>
        <button type="button" className="icon-btn" onClick={close} aria-label="بستن">
          <Icon name="close" size={17} strokeWidth={2} />
        </button>
      </div>

      {lines.length === 0 ? (
        <div className="drawer__body">
          <div className="cart-empty">
            <div className="cart-empty__emoji" aria-hidden="true">
              ☕
            </div>
            <h3 className="cart-empty__title">سبد شما خالی است</h3>
            <p className="cart-empty__text">
              یک قهوه و چیزی شیرین انتخاب کنید؛ از همین‌جا اضافه کنید.
            </p>
          </div>

          {quickItems.length > 0 && <div className="quick-picks__label">پیشنهاد کافه</div>}
          <div className="quick-picks">
            {quickItems.map((item) => (
              <button
                key={item.id}
                type="button"
                className="quick-pick"
                onClick={() => add(item.id)}
              >
                <span className="quick-pick__thumb">
                  <ItemImage src={item.image} alt={item.name} emoji={item.emoji} />
                </span>
                <span>
                  <span className="quick-pick__name">{item.name}</span>
                  <span className="quick-pick__price">{formatPrice(item.price)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="drawer__body">
            <div className="cart-lines">
              {lines.map((line) => (
                <CartLine key={line.item.id} line={line} />
              ))}
            </div>
          </div>

          <div className="drawer__foot">
            <div className="order-type" role="group" aria-label="نوع سفارش">
              {orderTypes.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  className={`order-type__btn${
                    orderType === type.id ? ' order-type__btn--active' : ''
                  }`}
                  onClick={() => setOrderType(type.id)}
                  aria-pressed={orderType === type.id}
                >
                  <span aria-hidden="true">{type.emoji}</span>
                  {type.label}
                </button>
              ))}
            </div>

            <label className="note-field">
              <span className="note-field__label">یادداشت برای باریستا (اختیاری)</span>
              <textarea
                className="note-field__input"
                value={note}
                onChange={(event) => setNote(event.target.value)}
                placeholder="مثلاً: شیر بادام، بدون شکر، شات اضافه…"
              />
            </label>

            <div className="summary">
              <div className="summary__row">
                <span>جمع آیتم‌ها</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="summary__row summary__row--muted">
                <span>هزینه ارسال (بیرون‌بر)</span>
                {deliveryFee === 0 ? (
                  <span className="summary__free">
                    {orderType === 'dine-in'
                      ? 'در محل — ندارد'
                      : `رایگان بالای ${formatPrice(site.delivery.freeOver)}`}
                  </span>
                ) : (
                  <span>{formatPrice(deliveryFee)}</span>
                )}
              </div>
              <div className="summary__row summary__row--total">
                <span>مبلغ قابل پرداخت</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>

          </div>
        </>
      )}
    </Drawer>
  );
}
