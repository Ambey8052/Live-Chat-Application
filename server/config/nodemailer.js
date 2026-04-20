import nodemailer from 'nodemailer';

const ensureSmtpConfigured = () => {
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();

    if (!smtpUser || !smtpPass) {
        console.warn('SMTP_USER/SMTP_PASS missing: skipping email');
        return false;
    }
    return true;
};

const getTransporter = () => {
    const smtpUser = (process.env.SMTP_USER || '').trim();
    const smtpPass = (process.env.SMTP_PASS || '').trim();

    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: smtpUser,
            pass: smtpPass,
        },
    });
};

export const sendSigninSuccessEmail = async ({ to, name }) => {
    if (!ensureSmtpConfigured()) {
        return;
    }

    const transporter = getTransporter();

    await transporter.sendMail({
        from: `Real Chat App <${process.env.SMTP_USER}>`,
        to,
        subject: 'Signin Successful - Welcome to Real Chat App',
        text: `Hi ${name},\n\nYour signin was successful. Welcome back to Real Chat App.\n\nFor your security, your password is never sent by email.\nIf this login was not you, reset your password immediately.\n\n- Real Chat App Team`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
                <h2>Welcome back, ${name}!</h2>
                <p>Your signin was successful.</p>
                <p>Thanks for using <strong>Real Chat App</strong>.</p>
                <p style="margin-top: 16px;">For your security, your password is never sent by email.</p>
                <p>If this login was not you, reset your password immediately.</p>
                <p style="margin-top: 20px; color: #444;">- Real Chat App Team</p>
            </div>
        `,
    });
};

export const sendInviteEmail = async ({ to, fromName, roomCode, message }) => {
    if (!ensureSmtpConfigured()) {
        return;
    }

    const transporter = getTransporter();

    const safeFrom = fromName || 'Your friend';
    const safeMessage = message || `Hey! Join my chat room using this code: ${roomCode}`;

    await transporter.sendMail({
        from: `Real Chat App <${process.env.SMTP_USER}>`,
        to,
        subject: `${safeFrom} invited you to join Real Chat App`,
        text: `Hi,\n\n${safeMessage}\n\nRoom code: ${roomCode}\n\nOpen Real Chat App and enter the room code to join.\n\n- Real Chat App Team`,
        html: `
            <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111;">
                <h2>You are invited to Real Chat App</h2>
                <p><strong>${safeFrom}</strong> invited you to join a chat room.</p>
                <p style="margin: 12px 0;">${safeMessage}</p>
                <p><strong>Chat Room code:</strong> ${roomCode}</p>
                <p style="margin-top: 16px;">Open Real Chat App and enter this room code to join.</p>
                <p style="margin-top: 20px; color: #444;">- Real Chat App Developer k@r@n</p>
            </div>
        `,
    });
};