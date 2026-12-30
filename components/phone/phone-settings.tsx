"use client";
import { usePhoneAction } from "@/components/phone/use-phone-action";
import { Button } from "@/components/ui/button";
import s from "@/components/phone/phone-settings.module.css";

/** Per-phone settings the user owns: the display name and the number Android reports. */
export function PhoneSettings({ id, displayName, defaultName, simNumber }: {
  id: string; displayName: string | null; defaultName: string; simNumber: string | null;
}) {
  const [, renameAction, renamePending] = usePhoneAction();
  const [, simAction, simPending] = usePhoneAction();
  return <section className={s.panel} aria-label="إعدادات الهاتف">
    <h5>إعدادات الهاتف</h5>
    <form action={renameAction} className={s.row}>
      <input type="hidden" name="operation" value="rename" />
      <input type="hidden" name="phoneId" value={id} />
      <label>
        <span>اسم الهاتف</span>
        <input name="displayName" defaultValue={displayName ?? ""} maxLength={40}
          placeholder={defaultName} autoComplete="off" />
      </label>
      <Button tiny disabled={renamePending}>{renamePending ? "جارٍ الحفظ…" : "حفظ الاسم"}</Button>
      <p className={s.hint}>يظهر هذا الاسم داخل Android أيضًا (حول الجهاز وتنبيهات تسجيل الدخول) عند تشغيل الهاتف التالي. اتركه فارغًا للرجوع إلى الاسم الافتراضي <span dir="ltr">{defaultName}</span>.</p>
    </form>
    <form action={simAction} className={s.row}>
      <input type="hidden" name="operation" value="simNumber" />
      <input type="hidden" name="phoneId" value={id} />
      <label>
        <span>رقم الهاتف داخل Android</span>
        <input name="simNumber" defaultValue={simNumber ?? ""} inputMode="tel" dir="ltr"
          placeholder="+9677XXXXXXXX" autoComplete="off" pattern="\+?[0-9\s()-]{7,20}" />
      </label>
      <Button tiny disabled={simPending}>{simPending ? "جارٍ الحفظ…" : "حفظ الرقم"}</Button>
      <p className={s.hint}>
        هذا الرقم الذي يراه Android والتطبيقات كرقم الشريحة فقط؛ لا ينشئ خطًا حقيقيًا ولا يستقبل مكالمات أو رسائل SMS.
        يسري عند إقلاع Android التالي: احفظ الرقم والهاتف يعمل، ثم أوقفه وشغّله مرة واحدة فيظهر الرقم الجديد. اتركه فارغًا للرجوع إلى الرقم الافتراضي.
      </p>
    </form>
  </section>;
}
