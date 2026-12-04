const mediaTypes = {
  "audio/mpeg": "mp3", "audio/mp4": "m4a", "audio/ogg": "ogg", "audio/wav": "wav",
  "video/mp4": "mp4", "video/webm": "webm", "image/jpeg": "jpg",
};

export async function saveChannelCard(db, post, id, download) {
  if (post.has_protected_content || post.paid_media) return;
  const assets = [];
  const text = post.text || post.caption || "";
  const attachment = post.audio || post.video || post.voice || post.document;
  const mime = attachment?.mime_type;
  const photo = post.photo?.at(-1) || attachment?.thumbnail;
  async function copy(file, type) {
    if (!file || !Object.hasOwn(mediaTypes, type) || file.file_size > 20 * 1024 * 1024) return;
    const path = `telegram/wutshy/${id}/${file.file_unique_id}.${mediaTypes[type]}`;
    const { buffer } = await download(file.file_id);
    const bucket = db.storage.from("media");
    const { error } = await bucket.upload(path, buffer, { contentType: type, upsert: true });
    if (error) throw error;
    assets.push({ kind: type.split("/")[0], url: bucket.getPublicUrl(path).data.publicUrl });
  }
  await copy(photo, "image/jpeg");
  await copy(attachment, mime);
  const title = post.audio?.title || attachment?.file_name || "";
  const value = { id, text, title, assets, album: post.media_group_id || null };
  const key = "wutshy-card-" + String(id).padStart(12, "0");
  const { error } = await db.from("wutshy_settings").upsert({ key, value });
  if (error) throw error;
}
