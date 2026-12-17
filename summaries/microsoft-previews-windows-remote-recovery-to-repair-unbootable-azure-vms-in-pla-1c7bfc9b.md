---
title: "Microsoft Previews Windows Remote Recovery to Repair Unbootable Azure VMs in Place"
article: "microsoft-previews-windows-remote-recovery-to-repair-unbootable-azure-vms-in-pla-1c7bfc9b.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/azure-vm-remote-recovery/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:51:49+00:00"
---

# Summary: Microsoft Previews Windows Remote Recovery to Repair Unbootable Azure VMs in Place

## Summary
Microsoft has released a public preview of Windows Remote Recovery for Azure VMs, allowing unbootable Windows VMs to self-repair directly from the Windows Recovery Environment (WinRE) instead of requiring an attached repair VM. This feature supports fixes from Quick Machine Recovery (QMR) via Windows Update or custom remediation scripts from the Azure Compute Gallery. The outcome is a streamlined recovery process where the agent applies remediation upon boot failure, which is currently supported for Windows 11 and Windows Server 2025 in specific Azure regions.

## Key points
- Enables in-place repair of unbootable Windows Azure VMs using WinRE.
- Fixes are applied via Quick Machine Recovery (QMR) or customer-authored remediation scripts from Azure Compute Gallery.
- The feature is opt-in and provisioned by enabling the `recoveryProfile` property during VM creation.
- Deployment currently lacks dedicated Azure CLI commands/SDK support, relying on `az rest` for deployment.
- Setup involves resizing the OS partition to create a 1 GB recovery partition.
- Supported OS versions include Windows 11 and Windows Server 2025.
- Custom remediations can be pre-staged or submitted on demand while the VM is in WinRE.
- The preview supports new, single VMs, but not existing VMs, scale sets, Server Core, or ARM64 images.

## Why it matters
Software engineers and data practitioners should care because this feature drastically simplifies the operational burden of managing failed Azure VMs. It allows for automated, in-place recovery, complementing existing backup and disaster recovery strategies.
