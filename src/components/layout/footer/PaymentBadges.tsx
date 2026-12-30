import styles from "@/app/allCss/template/footer.module.css";

export default function PaymentBadges() {
  return (
    <ul className={styles.paymentBadges} aria-label="Accepted payments">
      <li className={styles.paymentVisa}>VISA</li>
      <li className={styles.paymentMastercard} aria-label="Mastercard" />
      <li className={styles.paymentPaypal}>PayPal</li>
      <li className={styles.paymentSkrill}>Skrill</li>
      <li className={styles.paymentMaestro} aria-label="Maestro" />
      <li className={styles.paymentElectron}>
        VISA
        <br />
        Electron
      </li>
    </ul>
  );
}
