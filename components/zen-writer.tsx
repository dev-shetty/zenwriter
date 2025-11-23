'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Sidebar } from '@/components/sidebar';
import { EditorPane } from '@/components/editor-pane';
import { PreviewPane } from '@/components/preview-pane';
import { Button } from '@/components/ui/button';
import { PanelLeft, PanelRight, Save } from 'lucide-react';
import { createFile, saveFile, deleteFile, renameFile, getFileContent } from '@/app/actions';
import { cn } from '@/lib/utils';

interface ZenWriterProps {
  initialFiles: string[];
}

export function ZenWriter({ initialFiles }: ZenWriterProps) {
  const [files, setFiles] = useState<string[]>(initialFiles);
  const [currentFile, setCurrentFile] = useState<string | null>(null);
  const [content, setContent] = useState<string>('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [unsavedChanges, setUnsavedChanges] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'b') {
        e.preventDefault();
        setIsSidebarOpen((prev) => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Autosave timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (currentFile && unsavedChanges && !isSaving) {
        handleSave();
      }
    }, 10000);

    return () => clearInterval(interval);
  }, [currentFile, unsavedChanges, isSaving, content]);

  const handleSave = useCallback(async () => {
    if (!currentFile) return;
    setIsSaving(true);
    const result = await saveFile(currentFile, content);
    if (result.success) {
      setUnsavedChanges(false);
      setLastSaved(new Date());
    }
    setIsSaving(false);
  }, [currentFile, content]);

  const handleCreateFile = async () => {
    const baseName = 'untitled';
    let name = baseName;
    let i = 1;
    while (files.includes(name + '.md')) {
      name = `${baseName}-${i}`;
      i++;
    }
    
    const result = await createFile(name + '.md');
    if (result.success && result.filename) {
      setFiles(prev => [...prev, result.filename!].sort());
      handleSelectFile(result.filename!);
    }
  };

  const handleSelectFile = async (filename: string) => {
    if (currentFile && unsavedChanges) {
      await handleSave();
    }
    setCurrentFile(filename);
    const fileContent = await getFileContent(filename);
    setContent(fileContent);
    setUnsavedChanges(false);
  };

  const handleRenameFile = async (oldName: string, newName: string) => {
    const result = await renameFile(oldName, newName);
    if (result.success && result.newName) {
      setFiles(prev => prev.map(f => f === oldName ? result.newName! : f).sort());
      if (currentFile === oldName) {
        setCurrentFile(result.newName!);
      }
    }
  };

  const handleDeleteFile = async (filename: string) => {
    const result = await deleteFile(filename);
    if (result.success) {
      setFiles(prev => prev.filter(f => f !== filename));
      if (currentFile === filename) {
        setCurrentFile(null);
        setContent('');
      }
    }
  };

  const handleChange = (value: string) => {
    setContent(value);
    setUnsavedChanges(true);
  };

  return (
    <div className="flex h-screen w-full bg-background overflow-hidden">
      <Sidebar
        files={files}
        currentFile={currentFile}
        onSelectFile={handleSelectFile}
        onCreateFile={handleCreateFile}
        onRenameFile={handleRenameFile}
        onDeleteFile={handleDeleteFile}
        isOpen={isSidebarOpen}
      />
      
      <div className="flex-1 flex flex-col h-full relative transition-all duration-300">
        {/* Top Bar */}
        <div className="h-12 border-b border-border flex items-center justify-between px-4 bg-background z-10">
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-muted-foreground hover:text-foreground"
            >
              <PanelLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm font-medium text-muted-foreground">
              {currentFile ? currentFile.replace('.md', '') : 'No file selected'}
            </span>
          </div>
          
          <div className="flex items-center gap-4">
            {unsavedChanges && (
              <span className="text-xs text-yellow-500 animate-pulse">Unsaved changes</span>
            )}
            {isSaving && (
              <span className="text-xs text-blue-400">Saving...</span>
            )}
            {!unsavedChanges && !isSaving && lastSaved && (
              <span className="text-xs text-muted-foreground">
                Saved {lastSaved.toLocaleTimeString()}
              </span>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={handleSave}
              disabled={!currentFile || !unsavedChanges}
              className={cn(
                "text-muted-foreground hover:text-primary transition-colors",
                unsavedChanges && "text-primary"
              )}
            >
              <Save className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        {currentFile ? (
          <div className="flex-1 flex overflow-hidden">
            <div className="flex-1 h-full border-r border-border min-w-0">
              <EditorPane content={content} onChange={handleChange} />
            </div>
            <div className="flex-1 h-full min-w-0">
              <PreviewPane content={content} />
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <h1 className="text-4xl font-bold mb-4 text-primary neon-text">ZEN WRITER</h1>
              <p>Select or create a file to start writing</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
