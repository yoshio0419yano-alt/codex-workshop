export default function NewTaskPage() {
  return (
    <>
      <div className="page-header">
        <div>
          <h1>New Task</h1>
          <p>フォームのUIだけが用意されています。</p>
        </div>
      </div>
      <div className="form-card">
        <div className="todo-box">
          <strong>Workshop TODO:</strong> Chapter 4でServer Action、Validation、Neon保存処理を実装します。
        </div>
        <form>
          <div className="field">
            <label htmlFor="title">Title</label>
            <input id="title" name="title" placeholder="例: APIテストを追加する" />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" rows={5} />
          </div>
          <div className="field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" defaultValue="TODO">
              <option value="TODO">TODO</option>
              <option value="DOING">DOING</option>
              <option value="DONE">DONE</option>
            </select>
          </div>
          <button className="button" type="button" disabled title="Implement during the workshop">
            Save (Chapter 4で実装)
          </button>
          <p className="help">このボタンはスターターでは無効です。</p>
        </form>
      </div>
    </>
  );
}
