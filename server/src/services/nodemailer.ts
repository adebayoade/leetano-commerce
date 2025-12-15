import { container } from '@medusajs/framework';
import { Modules } from '@medusajs/framework/utils';

// Inside an API route, workflow, or subscriber
const notificationService = container.resolve(Modules.NOTIFICATION);

export async function sendEmail({
  to,
  subject,
  text,
  html,
  template,
}: {
  to: string;
  subject: string;
  text: string;
  html: string;
  template: string;
}) {
  await notificationService.createNotifications({
    to,
    channel: 'email',
    template,
    content: {
      subject,
      text,
      html,
    },
  });
}
