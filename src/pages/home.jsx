import React, { useState, useEffect } from "react";
import { PatternFormat } from "react-number-format";
import styles from "./home.module.css";

export default function Home() {
  const [number, setNumber] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    const cleanedNumber = number.replace(/\D/g, "");

    const url =
      "https://script.google.com/macros/s/AKfycbw2W2EkYdRBqUfA8WV8b3Cx__Fd0pbjI_ovyRt8oo6Ppi5xFWaTQ7rsortUn26UiqCq/exec";

    const formData = new FormData();
    formData.append("Name", name);
    formData.append("Email", cleanedNumber);

    const success = navigator.sendBeacon(url, formData);

    if (success) {
      setSuccess(true);
    } else {
      console.error("sendBeacon ishlamadi");
    }

    setIsLoading(false);
  };

  return (
    <div className={styles.mainWrapper}>
      <div className={styles.wrapper}>
        <div className={styles.left}></div>
        <div className={styles.right}></div>

        <div className={styles.modalOverlay}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {!success ? (
              <>
                <p className={styles.information}>
                  Chegirmali xonadon sohibi bo‘lish uchun ma’lumotlaringizni
                  qoldiring!
                </p>
                <div className={styles.form}>
                  <div className={styles.inputs}>
                    <input
                      type="text"
                      placeholder="Ismingiz"
                      name="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                    <PatternFormat
                      format="+998 ## ### ## ##"
                      allowEmptyFormatting
                      name="number"
                      mask=" "
                      value={number}
                      onValueChange={(values) =>
                        setNumber(values.formattedValue)
                      }
                      required
                      className={styles.contactInputPhone}
                      autoComplete="off"
                      placeholder="Telefon raqamingiz"
                    />
                  </div>
                  <div className={styles.submit}>
                    <button
                      className={number && name ? styles.activeButton : ""}
                      disabled={!number || !name}
                      onClick={handleSubmit}
                    >
                      Tasdiqlash
                    </button>
                    {isLoading && <div className={styles.loader}></div>}
                  </div>
                </div>
              </>
            ) : (
              <div className={styles.successMessage}>
                <h3>Ma’lumotlaringiz muvaffaqiyatli yuborildi!</h3>
                <p>Ertaga sizni ofisimizda kutamiz 🎉</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
