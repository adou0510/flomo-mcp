export class FlomoClient {
  private readonly apiUrl: string;


  /**
   * 构造函数
   * @param  apiUrl flomo api url
   */
  constructor({ apiUrl }: { apiUrl: string }) {
    this.apiUrl = apiUrl;
  }

  async writeNote({ content }: { content: string }) {
    try {
      if (!content) {
        throw new Error('content is required');
      }

      const req = {
        content
      };

      const resp = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(req)
      })


      if (!resp.ok) {
        throw new Error(`request failed with status ${resp.statusText}`);
      }
      return await resp.json();
    }
    catch (err) {
      throw err
    }
  }
}