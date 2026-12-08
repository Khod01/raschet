export default function History({ onOpen }: { onOpen?: (id: string, title: string) => void }) {
  return (
    <section className="kit-section">
      <div className="section-heading">
        <div>
          <span>АРХИВ</span>
          <h2>История расчётов</h2>
        </div>
      </div>
      <div className="component-board">
        <p>Экран в разработке…</p>
      </div>
    </section>
  );
}
