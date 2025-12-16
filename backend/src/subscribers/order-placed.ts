import { SubscriberArgs, type SubscriberConfig } from '@medusajs/framework';
import { sendEmail } from '../services/nodemailer';
import { Modules } from '@medusajs/framework/utils';

export default async function orderPlacedHandler({
  event: { data },
  container,
}: SubscriberArgs<{ id: string }>) {
  const logger = container.resolve('logger');

  logger.info('Sending confirmation email...');

  await sendEmail({
    to: 'test@gmail.com',
    subject: 'Order confirmation',
    text: 'Order confirmation',
    template: 'order-confirmation',
    html: `
      <h1>Order confirmation</h1>
      <p>Thank you for your order!</p>
    `,
  });
}

export const config: SubscriberConfig = {
  event: `order.placed`,
};

// import { Modules } from '@medusajs/framework/utils';
// import {
//   INotificationModuleService,
//   IOrderModuleService,
// } from '@medusajs/framework/types';
// import { SubscriberArgs, SubscriberConfig } from '@medusajs/medusa';
// import { sendEmail } from '../services/nodemailer';

// export default async function orderPlacedHandler({
//   event: { data },
//   container,
// }: SubscriberArgs<any>) {
//   const notificationModuleService: INotificationModuleService =
//     container.resolve(Modules.NOTIFICATION);
//   const orderModuleService: IOrderModuleService = container.resolve(
//     Modules.ORDER
//   );

//   const order = await orderModuleService.retrieveOrder(data.id, {
//     relations: ['items', 'summary', 'shipping_address'],
//   });
//   const shippingAddress = await (
//     orderModuleService as any
//   ).orderAddressService_.retrieve(order?.shipping_address?.id);

//   try {
//     await notificationModuleService.createNotifications({
//       to: order.email!,
//       channel: 'email',
//       template: 'order-confirmation',
//       data: { order, shippingAddress, preview: 'Thank you for your order!' },
//     });
//   } catch (error) {
//     console.error('Error sending order confirmation notification:', error);
//   }
// }

// export const config: SubscriberConfig = {
//   event: 'order.placed',
// };
