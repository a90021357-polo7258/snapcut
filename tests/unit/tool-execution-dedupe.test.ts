import { beforeEach, describe, expect, it, vi } from "vitest";

const trackRevenueTelemetryMock = vi.fn();
const getStoredUtmAttributionMock = vi.fn();

vi.mock("@/lib/telemetry", () => ({
  trackRevenueTelemetry: (...args: unknown[]) => trackRevenueTelemetryMock(...args),
  getStoredUtmAttribution: () => getStoredUtmAttributionMock(),
}));

import {
  reportToolExecution,
  resetReportedToolExecutions,
  resolveToolExecutionKey,
} from "../../apps/web/src/hooks/use-tool-processor";

describe("link-3: tool_execution 중복 방지 키 통일", () => {
  beforeEach(() => {
    resetReportedToolExecutions();
    trackRevenueTelemetryMock.mockReset();
    getStoredUtmAttributionMock.mockReset();
    getStoredUtmAttributionMock.mockReturnValue({
      utm_source: "test_link3",
      utm_medium: "article",
      utm_campaign: "resize",
    });
  });

  it("클라이언트 작업 번호를 항상 우선하고, 없을 때만 서버 jobId를 사용한다", () => {
    expect(resolveToolExecutionKey("client-1", "server-99")).toBe("client-1");
    expect(resolveToolExecutionKey("  client-2  ", "server-99")).toBe("client-2");
    expect(resolveToolExecutionKey("", "server-99")).toBe("server-99");
    expect(resolveToolExecutionKey(undefined, "server-99")).toBe("server-99");
    expect(resolveToolExecutionKey(null, null)).toBeUndefined();
  });

  it("같은 작업이 SSE 완료와 XHR 200 두 경로로 도착해도(서버 jobId가 달라도) 1회만 송신한다", () => {
    const first = reportToolExecution("remove-bg", "client-job-101", "server-job-a");
    const second = reportToolExecution("remove-bg", "client-job-101", "server-job-b");

    expect(first).toBe(true);
    expect(second).toBe(false);
    expect(trackRevenueTelemetryMock).toHaveBeenCalledTimes(1);
    expect(trackRevenueTelemetryMock).toHaveBeenCalledWith({
      stream_type: "tool_execution",
      tool_id: "remove-bg",
      utm_source: "test_link3",
      utm_medium: "article",
      utm_campaign: "resize",
      article_id: undefined,
    });
  });

  it("SSE 재연결(resume)과 일반 완료 경로가 같은 clientJobId를 쓰면 1회만 송신하고, 다른 작업은 각각 송신한다", () => {
    expect(reportToolExecution("resize", "client-job-201", "server-201")).toBe(true);
    expect(reportToolExecution("resize", "client-job-201", undefined)).toBe(false);
    expect(reportToolExecution("resize", "client-job-202", "server-202")).toBe(true);
    expect(trackRevenueTelemetryMock).toHaveBeenCalledTimes(2);
  });
});
