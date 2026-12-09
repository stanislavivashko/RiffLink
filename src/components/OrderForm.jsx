import Button from './ReButton.jsx';
import styles from './OrderForm.module.css';

export default function OrderForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Замовлення успішно відправлено!');
  };

  return (
    <form className={styles.formContainer} onSubmit={handleSubmit}>
      <h2 className={styles.title}>Оформити замовлення</h2>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Назва проєкту / пісні</label>
        <input
          type="text"
          className={styles.input}
          placeholder="Наприклад: Heavy Thrash Riff"
          required
        />
      </div>

      <div className={styles.row}>
        <div className={styles.fieldGroup}>
          <label className={styles.label}>Жанр</label>
          <select className={styles.select} name="genres" defaultValue="" required>
            <option value="" disabled>Оберіть жанр</option>
            <option value="Thrash Metal">Thrash Metal</option>
            <option value="Grunge">Grunge</option>
            <option value="Alternative">Alternative</option>
            <option value="Progressive">Progressive</option>
          </select>
        </div>

        <div className={styles.fieldGroup}>
          <label className={styles.label}>Темп (BPM)</label>
          <input
            type="number"
            className={styles.input}
            placeholder="120"
            min="40"
            max="300"
            required
          />
        </div>
      </div>

      <div className={styles.fieldGroup}>
        <label className={styles.label}>Опис завдання</label>
        <textarea
          className={styles.textarea} 
          placeholder="Вкажи стрій гітари, бажане звучання або референси..."
          required
        />
      </div>

      <Button type="submit" variant="def">
        ГОТОВО!
      </Button>
    </form>
  );
}