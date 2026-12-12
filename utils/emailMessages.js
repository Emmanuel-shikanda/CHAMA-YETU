

function resetEmailTemplate(name, link) {
  const brand = 'CHAMA-YETU';
  const green = '#00a859';
  const linkGreen = '#047857';
  const dark = '#0f172a';
  const bg = '#f5f4fd';
  const imageUrl = `https://i.ibb.co/NqFvb0x/nattanan23-money-2724241-1920.jpg`;
  const logoUrl = `https://i.ibb.co/RG5YNJvH/icons8-teamwork-100.png`;

  return `
  <div style="background:#e9e8f5;padding:16px 8px;font-family:Inter,Arial,Helvetica,sans-serif;">
    <div style="max-width:680px;margin:0 auto;border-radius:16px;overflow:hidden;background:${bg};font-size:0;line-height:0;text-align:center;">

      <!-- LEFT: photo panel -->
      <div style="display:inline-block;width:100%;max-width:280px;min-height:360px;vertical-align:top;box-sizing:border-box;background-color:#1e3a34;background-image:linear-gradient(rgba(10,30,25,0.65),rgba(10,30,25,0.65)),url('${imageUrl}');background-size:cover;background-position:center;">
        <div style="padding:28px;font-size:14px;line-height:1.5;text-align:left;">
          <span style="display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:10px 16px;color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:0.5px;">
            <img src="${logoUrl}" height="28" alt="" style="height:28px;width:auto;vertical-align:middle;border:0;margin-right:8px;">
            <span style="vertical-align:middle;">${brand}</span>
          </span>
          <div style="height:110px;font-size:1px;line-height:1px;">&nbsp;</div>
          <div style="color:#ffffff;font-size:28px;font-weight:bold;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Forgot your password?
          </div>
          <div style="color:#ffffff;font-size:14px;line-height:1.6;padding-top:10px;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            No worries. Reset it in a minute and get back to managing your group’s rotations and ledger.
          </div>
        </div>
      </div>

      <!-- RIGHT: content -->
      <div style="display:inline-block;width:100%;max-width:400px;vertical-align:top;box-sizing:border-box;background:${bg};">
        <div style="padding:32px 24px;font-size:14px;line-height:1.5;text-align:left;">
          <div style="font-size:28px;font-weight:bold;color:${dark};">Reset Password</div>

          <div style="font-size:15px;line-height:1.7;color:${dark};padding-top:16px;">
            Hi <b>${name || 'there'}</b>,<br><br>
            We received a request to reset your password. Tap the link below, or copy it and paste it into your browser, to choose a new one.
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Your reset link</div>
          <a href="${link}" style="display:block;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.6;font-weight:bold;color:${linkGreen};text-decoration:underline;word-break:break-all;overflow-wrap:anywhere;">
            ${link}
          </a>

          <div style="padding-top:20px;font-size:13px;line-height:1.6;color:#4b5563;">
            This link expires in <b style="color:${green};">10 minutes</b>.<br>
            If you didn’t request this, you can safely ignore this email.
          </div>

          <div style="padding-top:32px;font-size:12px;color:#6b7280;text-align:center;">
            Terms &nbsp;&nbsp; Privacy &nbsp;&nbsp; Cookies &nbsp;&nbsp; © Chama-Yetu
          </div>
        </div>
      </div>

    </div>
  </div>`;
}

function welcomeEmailTemplate(name) {
  const brand = 'CHAMA-YETU';
  const green = '#00a859';
  const linkGreen = '#047857';
  const dark = '#0f172a';
  const bg = '#f5f4fd';
  const imageUrl = `https://i.ibb.co/NqFvb0x/nattanan23-money-2724241-1920.jpg`;
  const logoUrl = `https://i.ibb.co/RG5YNJvH/icons8-teamwork-100.png`;
  const loginUrl = `${process.env.BASE_URL}/login`;

  return `
  <div style="background:#e9e8f5;padding:16px 8px;font-family:Inter,Arial,Helvetica,sans-serif;">
    <div style="max-width:680px;margin:0 auto;border-radius:16px;overflow:hidden;background:${bg};font-size:0;line-height:0;text-align:center;">

      <!-- LEFT: photo panel -->
      <div style="display:inline-block;width:100%;max-width:280px;min-height:360px;vertical-align:top;box-sizing:border-box;background-color:#1e3a34;background-image:linear-gradient(rgba(10,30,25,0.65),rgba(10,30,25,0.65)),url('${imageUrl}');background-size:cover;background-position:center;">
        <div style="padding:28px;font-size:14px;line-height:1.5;text-align:left;">
          <span style="display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:10px 16px;color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:0.5px;">
            <img src="${logoUrl}" height="28" alt="" style="height:28px;width:auto;vertical-align:middle;border:0;margin-right:8px;">
            <span style="vertical-align:middle;">${brand}</span>
          </span>
          <div style="height:110px;font-size:1px;line-height:1px;">&nbsp;</div>
          <div style="color:#ffffff;font-size:28px;font-weight:bold;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Welcome aboard!
          </div>
          <div style="color:#ffffff;font-size:14px;line-height:1.6;padding-top:10px;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Manage your rotations, track payouts, and keep your group ledger transparent.
          </div>
        </div>
      </div>

      <!-- RIGHT: content -->
      <div style="display:inline-block;width:100%;max-width:400px;vertical-align:top;box-sizing:border-box;background:${bg};">
        <div style="padding:32px 24px;font-size:14px;line-height:1.5;text-align:left;">
          <div style="font-size:28px;font-weight:bold;color:${dark};">Account Created </div>

          <div style="font-size:15px;line-height:1.7;color:${dark};padding-top:16px;">
            Hi <b>${name || 'there'}</b>,<br><br>
            Thanks for joining <b>${brand}</b>. Your account is ready, and you can now sign in and get started with your group.
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Sign in here</div>
          <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.6;font-weight:bold;color:${linkGreen};word-break:break-all;overflow-wrap:anywhere;">
            ${loginUrl}
          </div>

          <div style="padding-top:20px;font-size:13px;line-height:1.6;color:#4b5563;">
            Need help? Just reply to this email and <b style="color:${green};">we’ll be happy to help</b>.<br>
            If you didn’t create this account, you can safely ignore this email.
          </div>

          <div style="padding-top:32px;font-size:12px;color:#6b7280;text-align:center;">
            Terms &nbsp;&nbsp; Privacy &nbsp;&nbsp; Cookies &nbsp;&nbsp; © Chama-Yetu
          </div>
        </div>
      </div>

    </div>
  </div>`;
}

function supportRequestEmailTemplate(name, phone, chamaName, category, message, ticketId, submittedAt) {
  const brand = 'CHAMA-YETU';
  const green = '#00a859';
  const linkGreen = '#047857';
  const dark = '#0f172a';
  const bg = '#f5f4fd';
  const imageUrl = `https://i.ibb.co/NqFvb0x/nattanan23-money-2724241-1920.jpg`;
  const logoUrl = `https://i.ibb.co/RG5YNJvH/icons8-teamwork-100.png`;

  return `
  <div style="background:#e9e8f5;padding:16px 8px;font-family:Inter,Arial,Helvetica,sans-serif;">
    <div style="max-width:680px;margin:0 auto;border-radius:16px;overflow:hidden;background:${bg};font-size:0;line-height:0;text-align:center;">

      <!-- LEFT: photo panel -->
      <div style="display:inline-block;width:100%;max-width:280px;min-height:360px;vertical-align:top;box-sizing:border-box;background-color:#1e3a34;background-image:linear-gradient(rgba(10,30,25,0.65),rgba(10,30,25,0.65)),url('${imageUrl}');background-size:cover;background-position:center;">
        <div style="padding:28px;font-size:14px;line-height:1.5;text-align:left;">
          <span style="display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:10px 16px;color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:0.5px;">
            <img src="${logoUrl}" height="28" alt="" style="height:28px;width:auto;vertical-align:middle;border:0;margin-right:8px;">
            <span style="vertical-align:middle;">${brand}</span>
          </span>
          <div style="height:110px;font-size:1px;line-height:1px;">&nbsp;</div>
          <div style="color:#ffffff;font-size:28px;font-weight:bold;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            New support request
          </div>
          <div style="color:#ffffff;font-size:14px;line-height:1.6;padding-top:10px;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            A member needs help with their group's rotations and ledger.
          </div>
        </div>
      </div>

      <!-- RIGHT: content -->
      <div style="display:inline-block;width:100%;max-width:400px;vertical-align:top;box-sizing:border-box;background:${bg};">
        <div style="padding:32px 24px;font-size:14px;line-height:1.5;text-align:left;">
          <div style="font-size:28px;font-weight:bold;color:${dark};">Support Request</div>

          <div style="font-size:15px;line-height:1.7;color:${dark};padding-top:16px;">
            Hi <b>Support Team</b>,<br><br>
            <b>${name || 'A user'}</b> has sent a new request from the Chama-Yetu app. The details are below.
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Request details</div>
          <div style="display:block;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.8;color:${dark};word-break:break-word;overflow-wrap:anywhere;">
            <b>Ticket ID:</b> <span style="color:${linkGreen};font-weight:bold;">${ticketId || 'N/A'}</span><br>
            <b>Name:</b> ${name || 'Unknown'}<br>
            <b>Phone:</b> <a href="tel:${phone}" style="color:${linkGreen};text-decoration:underline;">${phone || 'N/A'}</a><br>
            <b>Chama:</b> ${chamaName || 'Not provided'}<br>
            <b>Category:</b> ${category || 'General'}<br>
            <b>Submitted:</b> ${submittedAt || new Date().toLocaleString('en-KE')}
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Issue</div>
          <div style="display:block;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.6;color:${dark};word-break:break-word;overflow-wrap:anywhere;white-space:pre-wrap;">${message || 'No message provided.'}</div>

          <div style="padding-top:20px;font-size:13px;line-height:1.6;color:#4b5563;">
            Please follow up within <b style="color:${green};">24 hours</b>.
          </div>

          <div style="padding-top:32px;font-size:12px;color:#6b7280;text-align:center;">
            Terms &nbsp;&nbsp; Privacy &nbsp;&nbsp; Cookies &nbsp;&nbsp; © Chama-Yetu
          </div>
        </div>
      </div>

    </div>
  </div>`;
}


function chamaCreatedEmailTemplate(name, chamaName, createdAt) {
  const brand = 'CHAMA-YETU';
  const green = '#00a859';
  const dark = '#0f172a';
  const bg = '#f5f4fd';
  const imageUrl = `https://i.ibb.co/NqFvb0x/nattanan23-money-2724241-1920.jpg`;
  const logoUrl = `https://i.ibb.co/RG5YNJvH/icons8-teamwork-100.png`;

  return `
  <div style="background:#e9e8f5;padding:16px 8px;font-family:Inter,Arial,Helvetica,sans-serif;">
    <div style="max-width:680px;margin:0 auto;border-radius:16px;overflow:hidden;background:${bg};font-size:0;line-height:0;text-align:center;">

      <!-- LEFT: photo panel -->
      <div style="display:inline-block;width:100%;max-width:280px;min-height:360px;vertical-align:top;box-sizing:border-box;background-color:#1e3a34;background-image:linear-gradient(rgba(10,30,25,0.65),rgba(10,30,25,0.65)),url('${imageUrl}');background-size:cover;background-position:center;">
        <div style="padding:28px;font-size:14px;line-height:1.5;text-align:left;">
          <span style="display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:10px 16px;color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:0.5px;">
            <img src="${logoUrl}" height="28" alt="" style="height:28px;width:auto;vertical-align:middle;border:0;margin-right:8px;">
            <span style="vertical-align:middle;">${brand}</span>
          </span>
          <div style="height:110px;font-size:1px;line-height:1px;">&nbsp;</div>
          <div style="color:#ffffff;font-size:28px;font-weight:bold;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Your chama is ready!
          </div>
          <div style="color:#ffffff;font-size:14px;line-height:1.6;padding-top:10px;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Congratulations. Start inviting members and manage your group’s rotations and ledger with ease.
          </div>
        </div>
      </div>

      <!-- RIGHT: content -->
      <div style="display:inline-block;width:100%;max-width:400px;vertical-align:top;box-sizing:border-box;background:${bg};">
        <div style="padding:32px 24px;font-size:14px;line-height:1.5;text-align:left;">
          <div style="font-size:28px;font-weight:bold;color:${dark};">Chama Created</div>

          <div style="font-size:15px;line-height:1.7;color:${dark};padding-top:16px;">
            Hi <b>${name || 'there'}</b>,<br><br>
            Great news! Your chama <b style="color:${green};">${chamaName || 'your group'}</b> has been created successfully. You are now the chairman of this chama and can start inviting members and managing your group.
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Chama details</div>
          <div style="display:block;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.8;color:${dark};word-break:break-word;overflow-wrap:anywhere;">
            <b>Chama name:</b> ${chamaName || 'N/A'}<br>
            <b>Chairman:</b> ${name || 'N/A'}<br>
           <b>Created:</b> ${
    createdAt
        ? new Date(createdAt).toLocaleString('en-KE', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        })
        : new Date().toLocaleString('en-KE')
}
          </div>

          <div style="padding-top:20px;font-size:13px;line-height:1.6;color:#4b5563;">
            Need help getting started? Just reach out to our support team.<br>
            If you didn’t create this chama, please contact us right away.
          </div>

          <div style="padding-top:32px;font-size:12px;color:#6b7280;text-align:center;">
            Terms &nbsp;&nbsp; Privacy &nbsp;&nbsp; Cookies &nbsp;&nbsp; © Chama-Yetu
          </div>
        </div>
      </div>

    </div>
  </div>`;
}

// Suggested subject: You’re in! Your request to join ${chamaName} has been approved

function chamaApprovedEmailTemplate(name, chamaName, approvedAt) {
  const brand = 'CHAMA-YETU';
  const green = '#00a859';
  const dark = '#0f172a';
  const bg = '#f5f4fd';
  const imageUrl = `https://i.ibb.co/NqFvb0x/nattanan23-money-2724241-1920.jpg`;
  const logoUrl = `https://i.ibb.co/RG5YNJvH/icons8-teamwork-100.png`;

  return `
  <div style="background:#e9e8f5;padding:16px 8px;font-family:Inter,Arial,Helvetica,sans-serif;">
    <div style="max-width:680px;margin:0 auto;border-radius:16px;overflow:hidden;background:${bg};font-size:0;line-height:0;text-align:center;">

      <!-- LEFT: photo panel -->
      <div style="display:inline-block;width:100%;max-width:280px;min-height:360px;vertical-align:top;box-sizing:border-box;background-color:#1e3a34;background-image:linear-gradient(rgba(10,30,25,0.65),rgba(10,30,25,0.65)),url('${imageUrl}');background-size:cover;background-position:center;">
        <div style="padding:28px;font-size:14px;line-height:1.5;text-align:left;">
          <span style="display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:12px;padding:10px 16px;color:#ffffff;font-size:15px;font-weight:bold;letter-spacing:0.5px;">
            <img src="${logoUrl}" height="28" alt="" style="height:28px;width:auto;vertical-align:middle;border:0;margin-right:8px;">
            <span style="vertical-align:middle;">${brand}</span>
          </span>
          <div style="height:110px;font-size:1px;line-height:1px;">&nbsp;</div>
          <div style="color:#ffffff;font-size:28px;font-weight:bold;line-height:1.2;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            You’re in!
          </div>
          <div style="color:#ffffff;font-size:14px;line-height:1.6;padding-top:10px;text-shadow:0 1px 4px rgba(0,0,0,0.6);">
            Welcome aboard. Your membership has been approved and you can now follow your group’s rotations and ledger with ease.
          </div>
        </div>
      </div>

      <!-- RIGHT: content -->
      <div style="display:inline-block;width:100%;max-width:400px;vertical-align:top;box-sizing:border-box;background:${bg};">
        <div style="padding:32px 24px;font-size:14px;line-height:1.5;text-align:left;">
          <div style="font-size:28px;font-weight:bold;color:${dark};">Request Approved</div>

          <div style="font-size:15px;line-height:1.7;color:${dark};padding-top:16px;">
            Hi <b>${name || 'there'}</b>,<br><br>
            Good news! Your request to join <b style="color:${green};">${chamaName || 'the chama'}</b> has been approved. You are now a member and can sign in to view your group and take part in its activities.
          </div>

          <div style="font-size:14px;font-weight:bold;color:${dark};padding:24px 0 8px;">Membership details</div>
          <div style="display:block;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;padding:14px;font-size:14px;line-height:1.8;color:${dark};word-break:break-word;overflow-wrap:anywhere;">
            <b>Chama name:</b> ${chamaName || 'N/A'}<br>
            <b>Member:</b> ${name || 'N/A'}<br>
           <b>Approved:</b> ${approvedAt}
          </div>

          <div style="padding-top:20px;font-size:13px;line-height:1.6;color:#4b5563;">
            Need help getting started? Just reach out to our support team.<br>
            If you didn’t request to join this chama, please contact us right away.
          </div>

          <div style="padding-top:32px;font-size:12px;color:#6b7280;text-align:center;">
            Terms &nbsp;&nbsp; Privacy &nbsp;&nbsp; Cookies &nbsp;&nbsp; © Chama-Yetu
          </div>
        </div>
      </div>

    </div>
  </div>`;
}


module.exports={welcomeEmailTemplate,resetEmailTemplate,supportRequestEmailTemplate,chamaCreatedEmailTemplate, chamaApprovedEmailTemplate};



























